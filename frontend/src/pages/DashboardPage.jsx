import { useMemo } from "react";
import useWallet from "../hooks/useWallet";
import useCrowdsale from "../hooks/useCrowdsale";
import useProjects from "../hooks/useProjects";
import useTreasury from "../hooks/useTreasury";
import { VI } from "../i18n/vi";

import ConnectWalletButton from "../components/wallet/ConnectWalletButton";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import ProgressBar from "../components/common/ProgressBar";
import StatCard from "../components/common/StatCard";
import Card from "../components/common/Card";

function formatTime(timestamp) {
  if (!timestamp) return "-";
  return new Date(timestamp * 1000).toLocaleString();
}

function getSaleStatus(startTime, endTime, finalized) {
  const now = Math.floor(Date.now() / 1000);

  if (finalized) {
    return {
      label: VI.dashboard.statusLabels.finalized,
      status: "default",
    };
  }

  if (now < startTime) {
    return {
      label: VI.dashboard.statusLabels.notStarted,
      status: "warning",
    };
  }

  if (now > endTime) {
    return {
      label: VI.dashboard.statusLabels.ended,
      status: "danger",
    };
  }

  return {
    label: VI.dashboard.statusLabels.active,
    status: "success",
  };
}

function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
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

export default function DashboardPage() {
  const { signer, address, chainId, isConnected, connectWallet } = useWallet();

  const {
    data: crowdsaleData,
    loading: loadingCrowdsale,
    loadCrowdsaleData,
  } = useCrowdsale(signer);

  const {
    projects,
    loading: loadingProjects,
    loadProjects,
  } = useProjects(signer);

  const projectIds = projects.map((p) => p.id);

  const {
    loading: loadingTreasury,
    balance,
    availableToAllocate,
    disbursements,
    loadTreasuryData,
  } = useTreasury(signer, projectIds);

  const approvedProjects = useMemo(
    () => projects.filter((p) => p.approved).length,
    [projects]
  );

  const activeProjects = useMemo(
    () => projects.filter((p) => p.active).length,
    [projects]
  );

  const totalRequested = useMemo(() => {
    return projects.reduce((sum, p) => sum + Number(p.requestedAmount || 0), 0);
  }, [projects]);

  const saleStatus = useMemo(() => {
    return getSaleStatus(
      crowdsaleData.startTime,
      crowdsaleData.endTime,
      crowdsaleData.finalized
    );
  }, [
    crowdsaleData.startTime,
    crowdsaleData.endTime,
    crowdsaleData.finalized,
  ]);

  function handleReloadAll() {
    loadCrowdsaleData();
    loadProjects();
    loadTreasuryData();
  }

  const loading = loadingCrowdsale || loadingProjects || loadingTreasury;

  return (
    <div className="stack-lg">
      <Section
        title={VI.dashboard.title}
        description={VI.dashboard.description}
      >
        <div className="stack-lg">
          <div className="row-wrap" style={{ justifyContent: "space-between" }}>
            <ConnectWalletButton
              isConnected={isConnected}
              address={address}
              chainId={chainId}
              connectWallet={connectWallet}
            />

            <div className="page-toolbar" style={{ marginTop: 0 }}>
              <Button
                onClick={handleReloadAll}
                variant="secondary"
                disabled={!isConnected}
              >
                {VI.dashboard.reload}
              </Button>

              <StatusBadge label={saleStatus.label} status={saleStatus.status} />
              <StatusBadge
                label={`${VI.dashboard.projects}: ${projects.length}`}
                status="info"
              />
              <StatusBadge
                label={`${VI.dashboard.disbursements}: ${disbursements.length}`}
                status="default"
              />
            </div>
          </div>

          <Card title="Tổng quan hệ thống">
            <div className="stack-md">
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Bảng điều khiển này giúp theo dõi nhanh tình trạng crowdsale,
                số lượng dự án, ngân quỹ treasury và các đợt giải ngân gần đây.
                Đây là màn hình tổng hợp trung tâm cho toàn bộ hệ thống mini-grants.
              </p>

              <div className="page-grid-stats">
                <HeroMetric
                  label="Kết nối ví"
                  value={isConnected ? "Đã kết nối" : "Chưa kết nối"}
                  meta={
                    isConnected
                      ? "Ví đã sẵn sàng để đọc dữ liệu on-chain"
                      : "Kết nối ví để tải dữ liệu hệ thống"
                  }
                />
                <HeroMetric
                  label="Mạng"
                  value={chainId ? String(chainId) : "-"}
                  meta="Kiểm tra đúng chain trước khi thao tác"
                />
                <HeroMetric
                  label="Trạng thái crowdsale"
                  value={saleStatus.label}
                  meta="Xác định theo startTime, endTime và finalized"
                />
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {!isConnected ? (
        <EmptyState
          title={VI.dashboard.notConnectedTitle}
          description={VI.dashboard.notConnectedDescription}
        />
      ) : loading ? (
        <Loading text={VI.dashboard.loading} />
      ) : (
        <>
          <Section title={VI.dashboard.systemOverview}>
            <div className="page-grid-stats">
              <StatCard
                title={VI.dashboard.ethRaised}
                value={`${crowdsaleData.weiRaised} ETH`}
                subtitle={`${VI.dashboard.hardCap}: ${crowdsaleData.hardCap} ETH`}
              />

              <StatCard
                title={VI.dashboard.tokensSold}
                value={`${crowdsaleData.tokensSold} GRANT`}
                subtitle={`${VI.dashboard.rateLabel} ${crowdsaleData.rate} GRANT`}
              />

              <StatCard
                title={VI.dashboard.projects}
                value={projects.length}
                subtitle={`${VI.dashboard.approved}: ${approvedProjects} | ${VI.dashboard.active}: ${activeProjects}`}
              />

              <StatCard
                title={VI.dashboard.treasuryBalance}
                value={`${balance} ETH`}
                subtitle={`${VI.dashboard.available}: ${availableToAllocate} ETH`}
              />

              <StatCard
                title={VI.dashboard.totalRequested}
                value={`${totalRequested} ETH`}
                subtitle={VI.dashboard.totalRequestedSubtitle}
              />

              <StatCard
                title={VI.dashboard.disbursements}
                value={disbursements.length}
                subtitle={VI.dashboard.totalDisbursementsSubtitle}
              />
            </div>
          </Section>

          <Section title={VI.dashboard.crowdsaleProgress}>
            <div className="page-grid-split">
              <Card title={VI.dashboard.saleProgress}>
                <div className="summary-list">
                  <ProgressBar
                    value={Number(crowdsaleData.weiRaised)}
                    max={Number(crowdsaleData.softCap)}
                    label={VI.dashboard.softCapProgress}
                    color="#16A34A"
                  />

                  <ProgressBar
                    value={Number(crowdsaleData.weiRaised)}
                    max={Number(crowdsaleData.hardCap)}
                    label={VI.dashboard.hardCapProgress}
                    color="#2563EB"
                  />
                </div>
              </Card>

              <Card title={VI.dashboard.saleWindow}>
                <div className="sale-meta-list">
                  <p>
                    <strong>{VI.dashboard.status}:</strong>{" "}
                    <StatusBadge
                      label={saleStatus.label}
                      status={saleStatus.status}
                    />
                  </p>
                  <p>
                    <strong>{VI.dashboard.softCap}:</strong>{" "}
                    {crowdsaleData.softCap} ETH
                  </p>
                  <p>
                    <strong>{VI.dashboard.hardCapText}:</strong>{" "}
                    {crowdsaleData.hardCap} ETH
                  </p>
                  <p>
                    <strong>{VI.dashboard.startTime}:</strong>{" "}
                    {formatTime(crowdsaleData.startTime)}
                  </p>
                  <p>
                    <strong>{VI.dashboard.endTime}:</strong>{" "}
                    {formatTime(crowdsaleData.endTime)}
                  </p>
                  <p>
                    <strong>{VI.dashboard.finalized}:</strong>{" "}
                    {crowdsaleData.finalized
                      ? VI.dashboard.yes
                      : VI.dashboard.no}
                  </p>
                </div>
              </Card>
            </div>
          </Section>

          <Section
            title={VI.dashboard.projectSummary}
            description={VI.dashboard.projectSummaryDescription}
          >
            {projects.length === 0 ? (
              <EmptyState
                title={VI.dashboard.noProjectsTitle}
                description={VI.dashboard.noProjectsDescription}
              />
            ) : (
              <div className="page-grid-projects">
                {projects.map((project) => (
                  <Card key={project.id}>
                    <div className="project-card__top">
                      <div>
                        <h3 style={{ margin: 0 }}>
                          #{project.id} - {project.name}
                        </h3>
                        <p className="project-card__recipient">
                          {shortenAddress(project.recipient)}
                        </p>
                      </div>

                      <div className="row-wrap">
                        <StatusBadge
                          label={
                            project.approved
                              ? VI.dashboard.approvedStatus
                              : VI.dashboard.pendingStatus
                          }
                          status={project.approved ? "success" : "warning"}
                        />
                        <StatusBadge
                          label={
                            project.active
                              ? VI.dashboard.activeStatus
                              : VI.dashboard.inactiveStatus
                          }
                          status={project.active ? "info" : "default"}
                        />
                      </div>
                    </div>

                    <p className="project-card__desc">{project.description}</p>

                    <div className="project-card__stats">
                      <div className="project-card__stat">
                        <p className="project-card__stat-label">
                          {VI.dashboard.requested}
                        </p>
                        <h4 className="project-card__stat-value">
                          {project.requestedAmount} ETH
                        </h4>
                      </div>

                      <div className="project-card__stat">
                        <p className="project-card__stat-label">
                          {VI.dashboard.allocated}
                        </p>
                        <h4 className="project-card__stat-value">
                          {project.allocatedAmount} ETH
                        </h4>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Section>

          <Section
            title={VI.dashboard.recentDisbursements}
            description={VI.dashboard.recentDisbursementsDescription}
          >
            {disbursements.length === 0 ? (
              <EmptyState
                title={VI.dashboard.noDisbursementsTitle}
                description={VI.dashboard.noDisbursementsDescription}
              />
            ) : (
              <div className="recent-list">
                {[...disbursements]
                  .slice(-5)
                  .reverse()
                  .map((item) => (
                    <Card key={item.index} className="recent-item">
                      <div className="recent-item__top">
                        <strong>Project #{item.projectId}</strong>
                        <span className="recent-item__time">
                          {formatTime(item.timestamp)}
                        </span>
                      </div>

                      <p>
                        <strong>{VI.dashboard.recipient}:</strong>{" "}
                        {shortenAddress(item.recipient)}
                      </p>
                      <p>
                        <strong>{VI.dashboard.amount}:</strong> {item.amount} ETH
                      </p>
                      <p>
                        <strong>{VI.dashboard.note}:</strong> {item.note || "-"}
                      </p>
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