import { useMemo } from "react";
import useWallet from "../hooks/useWallet";
import useProjects from "../hooks/useProjects";
import useTreasury from "../hooks/useTreasury";
import { VI } from "../i18n/vi";

import ConnectWalletButton from "../components/wallet/ConnectWalletButton";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import Card from "../components/common/Card";

import TreasurySummaryCard from "../components/treasury/TreasurySummaryCard";
import ProjectFundCard from "../components/treasury/ProjectFundCard";
import DisbursementList from "../components/treasury/DisbursementList";

function HeroMetric({ label, value, meta }) {
  return (
    <Card className="metric-card">
      <p className="metric-card__label">{label}</p>
      <h3 className="metric-card__value gradient-gold">{value}</h3>
      {meta ? <p className="metric-card__meta">{meta}</p> : null}
    </Card>
  );
}

export default function TreasuryPage() {
  const { signer, address, chainId, isConnected, connectWallet } = useWallet();
  const { projects, loading: loadingProjects } = useProjects(signer);

  const projectIds = projects.map((p) => p.id);

  const {
    loading,
    balance,
    availableToAllocate,
    projectFunds,
    disbursements,
    loadTreasuryData,
  } = useTreasury(signer, projectIds);

  const totalAllocated = useMemo(() => {
    return Object.values(projectFunds).reduce((sum, item) => {
      return sum + Number(item?.allocatedAmount || 0);
    }, 0);
  }, [projectFunds]);

  const totalReleased = useMemo(() => {
    return Object.values(projectFunds).reduce((sum, item) => {
      return sum + Number(item?.releasedAmount || 0);
    }, 0);
  }, [projectFunds]);

  const totalPendingRelease = useMemo(() => {
    return Math.max(Number(totalAllocated) - Number(totalReleased), 0);
  }, [totalAllocated, totalReleased]);

  return (
    <div className="stack-lg">
      <Section
        title={VI.treasury.title}
        description={VI.treasury.description}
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
                onClick={loadTreasuryData}
                variant="secondary"
                disabled={!isConnected}
              >
                {VI.treasury.reload}
              </Button>

              <StatusBadge
                label={`${VI.treasury.projects}: ${projects.length}`}
                status="default"
              />
              <StatusBadge
                label={`${VI.treasury.disbursements}: ${disbursements.length}`}
                status="info"
              />
              <StatusBadge
                label={`${VI.treasury.allocated}: ${totalAllocated} ETH`}
                status="warning"
              />
              <StatusBadge
                label={`${VI.treasury.released}: ${totalReleased} ETH`}
                status="success"
              />
            </div>
          </div>

          <Card title="Tổng quan Treasury">
            <div className="stack-md">
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Treasury là nơi quản lý ngân quỹ của hệ thống, theo dõi số dư hiện
                tại, lượng vốn có thể phân bổ, số tiền đã cấp cho từng dự án và
                lịch sử giải ngân. Trang này giúp kiểm soát minh bạch dòng tiền
                on-chain cho toàn bộ chương trình mini-grants.
              </p>

              <div className="page-grid-stats">
                <HeroMetric
                  label="Kết nối ví"
                  value={isConnected ? "Đã kết nối" : "Chưa kết nối"}
                  meta={
                    isConnected
                      ? "Có thể tải dữ liệu treasury từ blockchain"
                      : "Kết nối ví để xem dữ liệu ngân quỹ"
                  }
                />
                <HeroMetric
                  label="Mạng"
                  value={chainId ? String(chainId) : "-"}
                  meta="Kiểm tra đúng chain trước khi đọc dữ liệu"
                />
                <HeroMetric
                  label="Tổng dự án"
                  value={projects.length}
                  meta="Số dự án hiện có liên quan đến treasury"
                />
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {!isConnected ? (
        <EmptyState
          title={VI.treasury.notConnectedTitle}
          description={VI.treasury.notConnectedDescription}
        />
      ) : loading || loadingProjects ? (
        <Loading text={VI.treasury.loading} />
      ) : (
        <>
          <Section title="Tình hình ngân quỹ">
            <div className="page-grid-stats">
              <HeroMetric
                label={VI.treasury.balance}
                value={`${balance} ETH`}
                meta="Tổng số dư hiện có trong treasury"
              />
              <HeroMetric
                label={VI.treasury.available}
                value={`${availableToAllocate} ETH`}
                meta="Phần ngân sách còn có thể phân bổ"
              />
              <HeroMetric
                label={VI.treasury.allocated}
                value={`${totalAllocated} ETH`}
                meta="Tổng ngân sách đã cấp cho các dự án"
              />
              <HeroMetric
                label={VI.treasury.released}
                value={`${totalReleased} ETH`}
                meta="Tổng số ETH đã giải ngân thực tế"
              />
              <HeroMetric
                label="Chờ giải ngân"
                value={`${totalPendingRelease} ETH`}
                meta="Phần đã allocate nhưng chưa release"
              />
              <HeroMetric
                label={VI.treasury.disbursements}
                value={disbursements.length}
                meta="Số lần giải ngân đã ghi nhận"
              />
            </div>
          </Section>

          <TreasurySummaryCard
            balance={balance}
            availableToAllocate={availableToAllocate}
          />

          <Section
            title={VI.treasury.projectFundingTitle}
            description={VI.treasury.projectFundingDescription}
          >
            {projects.length === 0 ? (
              <EmptyState
                title={VI.treasury.noProjectsTitle}
                description={VI.treasury.noProjectsDescription}
              />
            ) : (
              <div className="stack-md">
                <div className="row-wrap">
                  <StatusBadge
                    label={`Dự án: ${projects.length}`}
                    status="default"
                  />
                  <StatusBadge
                    label={`Đã allocate: ${totalAllocated} ETH`}
                    status="warning"
                  />
                  <StatusBadge
                    label={`Đã release: ${totalReleased} ETH`}
                    status="success"
                  />
                </div>

                <div className="page-grid-project-cards">
                  {projects.map((project) => (
                    <ProjectFundCard
                      key={project.id}
                      project={project}
                      fund={projectFunds[project.id]}
                    />
                  ))}
                </div>
              </div>
            )}
          </Section>

          <Section
            title={VI.treasury.disbursementHistoryTitle || "Lịch sử giải ngân"}
            description={
              VI.treasury.disbursementHistoryDescription ||
              "Theo dõi các lần giải ngân gần đây cho từng dự án để đảm bảo minh bạch và dễ kiểm toán."
            }
          >
            {disbursements.length === 0 ? (
              <EmptyState
                title={VI.treasury.noDisbursementsTitle}
                description={VI.treasury.noDisbursementsDescription}
              />
            ) : (
              <DisbursementList disbursements={disbursements} />
            )}
          </Section>
        </>
      )}
    </div>
  );
}