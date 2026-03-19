import { useMemo, useState } from "react";
import useWallet from "../hooks/useWallet";
import useProjects from "../hooks/useProjects";
import useVoting from "../hooks/useVoting";
import { VI } from "../i18n/vi";

import ConnectWalletButton from "../components/wallet/ConnectWalletButton";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import MessageBox from "../components/common/MessageBox";

function formatTime(timestamp) {
  if (!timestamp) return "-";
  return new Date(timestamp * 1000).toLocaleString();
}

function toSafeNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function getRoundStatus(round) {
  if (!round) {
    return { label: VI.voting.statusLabels.unknown, status: "default" };
  }

  const now = Math.floor(Date.now() / 1000);

  if (round.finalized) {
    return { label: VI.voting.statusLabels.finalized, status: "default" };
  }
  if (now < round.startTime) {
    return { label: VI.voting.statusLabels.notStarted, status: "warning" };
  }
  if (now > round.endTime) {
    return { label: VI.voting.statusLabels.ended, status: "danger" };
  }
  return { label: VI.voting.statusLabels.active, status: "success" };
}

function HeroMetric({ label, value, meta }) {
  return (
    <Card className="metric-card">
      <p className="metric-card__label">{label}</p>
      <h3 className="metric-card__value gradient-gold">{value}</h3>
      {meta ? <p className="metric-card__meta">{meta}</p> : null}
    </Card>
  );
}

export default function VotingPage() {
  const { signer, address, chainId, isConnected, connectWallet } = useWallet();
  const { projects } = useProjects(signer);

  const [roundId, setRoundId] = useState(1);
  const [voteInputs, setVoteInputs] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [submitting, setSubmitting] = useState(false);
  const [delegating, setDelegating] = useState(false);

  const {
    loading,
    error,
    round,
    eligibleProjectIds,
    projectVotes,
    winningProjects,
    tokenBalance,
    votingPower,
    remainingVotingPower,
    loadVotingData,
    delegateToSelf,
    submitVoteBatch,
  } = useVoting(signer, address, roundId);

  const projectMap = useMemo(() => {
    const map = {};
    projects.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [projects]);

  const totalVote = useMemo(() => {
    return Object.values(voteInputs).reduce((sum, value) => {
      return sum + toSafeNumber(value);
    }, 0);
  }, [voteInputs]);

  const remainingPowerNum = useMemo(() => {
    return toSafeNumber(remainingVotingPower);
  }, [remainingVotingPower]);

  const isOverPower = totalVote > remainingPowerNum;
  const roundStatus = getRoundStatus(round);
  const isRoundActive = roundStatus.status === "success";

  const canSubmitVote =
    isConnected &&
    !loading &&
    !submitting &&
    isRoundActive &&
    eligibleProjectIds.length > 0 &&
    totalVote > 0 &&
    !isOverPower;

  function handleAmountChange(projectId, value) {
    setVoteInputs((prev) => ({
      ...prev,
      [projectId]: value,
    }));
  }

  async function handleDelegate() {
    try {
      setDelegating(true);
      setMessage("");
      setMessageType("info");

      await delegateToSelf();

      setMessage(VI.voting.successDelegate);
      setMessageType("success");
    } catch (err) {
      console.error(err);
      setMessage(err?.reason || err?.message || VI.voting.failedDelegate);
      setMessageType("error");
    } finally {
      setDelegating(false);
    }
  }

  async function handleVote() {
    try {
      setSubmitting(true);
      setMessage("");
      setMessageType("info");

      if (!round) {
        setMessage(VI.voting.invalidRound);
        setMessageType("error");
        return;
      }

      if (!isRoundActive) {
        setMessage(VI.voting.inactiveRound);
        setMessageType("error");
        return;
      }

      if (totalVote <= 0) {
        setMessage(VI.voting.invalidVoteAmount);
        setMessageType("error");
        return;
      }

      if (isOverPower) {
        setMessage(
          `${VI.voting.voteExceededMessagePrefix} (${totalVote}) ${VI.voting.voteExceededMessageMiddle} (${remainingVotingPower})`
        );
        setMessageType("error");
        return;
      }

      await submitVoteBatch(voteInputs);

      setMessage(VI.voting.successVote);
      setMessageType("success");
      setVoteInputs({});
    } catch (err) {
      console.error(err);
      setMessage(err?.reason || err?.message || VI.voting.failedVote);
      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="stack-lg">
      <Section title={VI.voting.title} description={VI.voting.description}>
        <div className="stack-lg">
          <div className="row-wrap" style={{ justifyContent: "space-between" }}>
            <ConnectWalletButton
              isConnected={isConnected}
              address={address}
              chainId={chainId}
              connectWallet={connectWallet}
            />

            <div className="page-toolbar" style={{ marginTop: 0 }}>
              <StatusBadge label={roundStatus.label} status={roundStatus.status} />
              {delegating ? (
                <StatusBadge label={VI.voting.delegating} status="warning" />
              ) : null}
              {submitting ? (
                <StatusBadge label={VI.voting.submitting} status="warning" />
              ) : null}
            </div>
          </div>

          <Card title="Tổng quan bỏ phiếu">
            <div className="stack-md">
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Trang này cho phép người dùng theo dõi vòng bỏ phiếu hiện tại,
                kiểm tra voting power, tự delegate quyền biểu quyết cho chính mình
                và phân bổ phiếu cho các dự án đủ điều kiện trong từng round.
              </p>

              <div className="page-grid-stats">
                <HeroMetric
                  label="Kết nối ví"
                  value={isConnected ? "Đã kết nối" : "Chưa kết nối"}
                  meta={
                    isConnected
                      ? "Ví sẵn sàng để đọc dữ liệu voting"
                      : "Kết nối ví để tham gia bỏ phiếu"
                  }
                />
                <HeroMetric
                  label="Mạng"
                  value={chainId ? String(chainId) : "-"}
                  meta="Kiểm tra đúng chain trước khi vote"
                />
                <HeroMetric
                  label={VI.voting.round}
                  value={`#${roundId}`}
                  meta="Round đang được tải dữ liệu"
                />
              </div>
            </div>
          </Card>

          <div className="vote-toolbar">
            <div className="vote-input-group">
              <label className="vote-input-group__label">{VI.voting.roundId}</label>
              <input
                type="number"
                min="1"
                value={roundId}
                onChange={(e) => setRoundId(Number(e.target.value))}
              />
            </div>

            <Button
              variant="secondary"
              onClick={loadVotingData}
              disabled={!isConnected}
            >
              {VI.voting.reload}
            </Button>

            <Button onClick={handleDelegate} disabled={!isConnected || delegating}>
              {delegating ? VI.voting.delegating : VI.voting.delegateToSelf}
            </Button>
          </div>

          <MessageBox
            message={message || VI.voting.defaultWarning}
            type={message ? messageType : "warning"}
          />
        </div>
      </Section>

      {!isConnected ? (
        <EmptyState
          title={VI.voting.notConnectedTitle}
          description={VI.voting.notConnectedDescription}
        />
      ) : loading ? (
        <Loading text={VI.voting.loading} />
      ) : error ? (
        <MessageBox message={error} type="error" />
      ) : (
        <>
          <Section title={VI.voting.overviewTitle}>
            <div className="page-grid-stats">
              <HeroMetric
                label={VI.voting.tokenBalance}
                value={`${tokenBalance} GRANT`}
                meta="Số token đang nắm giữ"
              />

              <HeroMetric
                label={VI.voting.votingPower}
                value={`${votingPower} GRANT`}
                meta="Tổng quyền biểu quyết hiện có"
              />

              <HeroMetric
                label={VI.voting.remainingPower}
                value={`${remainingVotingPower} GRANT`}
                meta="Phần voting power còn lại trong round"
              />

              <HeroMetric
                label={VI.voting.totalVoteInput}
                value={totalVote}
                meta="Tổng phiếu đã nhập để chuẩn bị submit"
              />
            </div>
          </Section>

          <Section title={VI.voting.roundInfoTitle}>
            {!round ? (
              <EmptyState
                title={VI.voting.roundNotFoundTitle}
                description={VI.voting.roundNotFoundDescription}
              />
            ) : (
              <div className="page-grid-stats">
                <HeroMetric
                  label={VI.voting.round}
                  value={`#${round.id}`}
                />

                <Card className="metric-card">
                  <p className="metric-card__label">{VI.voting.status}</p>
                  <div style={{ marginTop: 8 }}>
                    <StatusBadge
                      label={roundStatus.label}
                      status={roundStatus.status}
                    />
                  </div>
                </Card>

                <Card className="metric-card">
                  <p className="metric-card__label">{VI.voting.startTime}</p>
                  <h3 className="metric-card__value" style={{ fontSize: 18 }}>
                    {formatTime(round.startTime)}
                  </h3>
                </Card>

                <Card className="metric-card">
                  <p className="metric-card__label">{VI.voting.endTime}</p>
                  <h3 className="metric-card__value" style={{ fontSize: 18 }}>
                    {formatTime(round.endTime)}
                  </h3>
                </Card>

                <HeroMetric
                  label={VI.voting.snapshotBlock}
                  value={round.snapshotBlock}
                />

                <HeroMetric
                  label={VI.voting.finalized}
                  value={round.finalized ? VI.voting.yes : VI.voting.no}
                />
              </div>
            )}
          </Section>

          <Section
            title={VI.voting.allocationTitle}
            description={VI.voting.allocationDescription}
          >
            {eligibleProjectIds.length === 0 ? (
              <EmptyState
                title={VI.voting.noEligibleProjectsTitle}
                description={VI.voting.noEligibleProjectsDescription}
              />
            ) : (
              <>
                <div className="page-grid-project-cards">
                  {eligibleProjectIds.map((projectId) => {
                    const project = projectMap[projectId];

                    return (
                      <Card key={projectId}>
                        <div className="vote-card__top">
                          <div>
                            <h3 style={{ margin: 0 }}>
                              {VI.voting.project} #{projectId}
                              {project?.name ? ` - ${project.name}` : ""}
                            </h3>
                          </div>

                          <StatusBadge
                            label={`${projectVotes[projectId] || "0"} ${VI.voting.votes}`}
                            status="info"
                          />
                        </div>

                        {project ? (
                          <>
                            <p className="project-card__desc">{project.description}</p>

                            <div className="project-card__stats" style={{ marginTop: 12 }}>
                              <div className="project-card__stat">
                                <p className="project-card__stat-label">
                                  {VI.voting.requested}
                                </p>
                                <h4 className="project-card__stat-value">
                                  {project.requestedAmount} ETH
                                </h4>
                              </div>

                              <div className="project-card__stat">
                                <p className="project-card__stat-label">
                                  {VI.voting.currentVotes}
                                </p>
                                <h4 className="project-card__stat-value">
                                  {projectVotes[projectId] || "0"} GRANT
                                </h4>
                              </div>
                            </div>
                          </>
                        ) : (
                          <p>{VI.voting.missingProject}</p>
                        )}

                        {!round?.finalized && (
                          <div
                            className="vote-input-group"
                            style={{ marginTop: 16 }}
                          >
                            <label className="vote-input-group__label">
                              {VI.voting.voteAmount}
                            </label>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              placeholder={VI.voting.votePlaceholder}
                              value={voteInputs[projectId] || ""}
                              onChange={(e) =>
                                handleAmountChange(projectId, e.target.value)
                              }
                            />
                          </div>
                        )}
                      </Card>
                    );
                  })}
                </div>

                <div className="vote-card__summary">
                  <Card title="Tổng hợp phiếu bầu">
                    <div className="vote-summary-box">
                      <div>
                        <p className="vote-summary-box__meta">
                          {VI.voting.totalVotesEntered}
                        </p>
                        <h3 className="vote-summary-box__value">
                          {totalVote} / {remainingVotingPower}
                        </h3>
                      </div>

                      <StatusBadge
                        label={
                          isOverPower
                            ? VI.voting.overVotingPower
                            : VI.voting.voteAmountValid
                        }
                        status={isOverPower ? "danger" : "success"}
                      />
                    </div>

                    <div style={{ marginTop: 16 }}>
                      {!isRoundActive && (
                        <MessageBox
                          message={VI.voting.roundNotVotable}
                          type="error"
                        />
                      )}

                      {isOverPower && (
                        <MessageBox
                          message={`${VI.voting.voteExceededMessagePrefix} ${totalVote} ${VI.voting.voteExceededMessageMiddle} ${remainingVotingPower}`}
                          type="error"
                        />
                      )}

                      <div className="admin-actions">
                        <Button onClick={handleVote} disabled={!canSubmitVote}>
                          {submitting
                            ? VI.voting.submitting
                            : VI.voting.submitVote}
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </>
            )}
          </Section>

          <Section
            title={VI.voting.rankingTitle}
            description={VI.voting.rankingDescription}
          >
            {winningProjects.length === 0 ? (
              <EmptyState
                title={VI.voting.noRankingTitle}
                description={VI.voting.noRankingDescription}
              />
            ) : (
              <div className="ranking-list">
                {winningProjects.map((projectId, index) => (
                  <Card key={projectId}>
                    <div className="ranking-item__top">
                      <div>
                        <h3 style={{ margin: 0 }}>
                          #{index + 1} - {VI.voting.project} #{projectId}
                          {projectMap[projectId]?.name
                            ? ` - ${projectMap[projectId].name}`
                            : ""}
                        </h3>
                        <p className="ranking-item__meta">
                          {VI.voting.currentVotes}: {projectVotes[projectId] || "0"} GRANT
                        </p>
                      </div>

                      <StatusBadge
                        label={index === 0 ? VI.voting.leading : VI.voting.ranked}
                        status={index === 0 ? "success" : "info"}
                      />
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Section>
        </>
      )}
    </div>
  );
}