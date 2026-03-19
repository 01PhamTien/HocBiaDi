import { useMemo, useState } from "react";
import useWallet from "../hooks/useWallet";
import useProjects from "../hooks/useProjects";
import { VI } from "../i18n/vi";

import ConnectWalletButton from "../components/wallet/ConnectWalletButton";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import ProjectCard from "../components/project/ProjectCard";
import Card from "../components/common/Card";

function HeroMetric({ label, value, meta }) {
  return (
    <Card className="metric-card">
      <p className="metric-card__label">{label}</p>
      <h3 className="metric-card__value gradient-gold">{value}</h3>
      {meta ? <p className="metric-card__meta">{meta}</p> : null}
    </Card>
  );
}

export default function ProjectsPage() {
  const { signer, address, chainId, isConnected, connectWallet } = useWallet();
  const { projects, loading, loadProjects } = useProjects(signer);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (search.trim()) {
      const keyword = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword)
      );
    }

    if (filter === "approved") result = result.filter((p) => p.approved);
    if (filter === "not-approved") result = result.filter((p) => !p.approved);
    if (filter === "active") result = result.filter((p) => p.active);
    if (filter === "inactive") result = result.filter((p) => !p.active);

    return result;
  }, [projects, search, filter]);

  const approvedCount = useMemo(
    () => projects.filter((p) => p.approved).length,
    [projects]
  );

  const activeCount = useMemo(
    () => projects.filter((p) => p.active).length,
    [projects]
  );

  const inactiveCount = useMemo(
    () => projects.filter((p) => !p.active).length,
    [projects]
  );

  const pendingCount = useMemo(
    () => projects.filter((p) => !p.approved).length,
    [projects]
  );

  return (
    <div className="stack-lg">
      <Section
        title={VI.projects.title}
        description={VI.projects.description}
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
                variant="secondary"
                onClick={loadProjects}
                disabled={!isConnected}
              >
                {VI.projects.reload}
              </Button>

              <StatusBadge
                label={`${VI.projects.total}: ${projects.length}`}
                status="default"
              />
              <StatusBadge
                label={`${VI.projects.approved}: ${approvedCount}`}
                status="success"
              />
              <StatusBadge
                label={`${VI.projects.active}: ${activeCount}`}
                status="info"
              />
            </div>
          </div>

          <Card title="Tổng quan dự án">
            <div className="stack-md">
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Trang này hiển thị toàn bộ các dự án đã được đưa vào hệ thống.
                Người dùng có thể tìm kiếm theo tên hoặc mô tả, đồng thời lọc
                nhanh theo trạng thái xét duyệt và hoạt động để theo dõi danh
                sách dự án minh bạch hơn.
              </p>

              <div className="page-grid-stats">
                <HeroMetric
                  label="Kết nối ví"
                  value={isConnected ? "Đã kết nối" : "Chưa kết nối"}
                  meta={
                    isConnected
                      ? "Có thể tải danh sách dự án từ blockchain"
                      : "Kết nối ví để xem và tương tác dữ liệu"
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
                  meta="Tất cả dự án hiện có trong registry"
                />
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {!isConnected ? (
        <EmptyState
          title={VI.projects.notConnectedTitle}
          description={VI.projects.notConnectedDescription}
        />
      ) : loading ? (
        <Loading text={VI.projects.loading} />
      ) : (
        <>
          <Section title={VI.projects.searchFilterTitle}>
            <div className="page-grid-split">
              <Card title="Tìm kiếm và lọc">
                <div className="admin-form-grid">
                  <div className="filter-grid">
                    <input
                      type="text"
                      placeholder={VI.projects.searchPlaceholder}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      <option value="all">{VI.projects.filterAll}</option>
                      <option value="approved">{VI.projects.filterApproved}</option>
                      <option value="not-approved">
                        {VI.projects.filterNotApproved}
                      </option>
                      <option value="active">{VI.projects.filterActive}</option>
                      <option value="inactive">{VI.projects.filterInactive}</option>
                    </select>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      color: "var(--text-muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    Bạn có thể tìm theo tên dự án hoặc phần mô tả. Bộ lọc sẽ giúp
                    thu hẹp danh sách theo trạng thái phê duyệt và trạng thái hoạt động.
                  </p>
                </div>
              </Card>

              <Card title="Thống kê nhanh">
                <div className="page-grid-stats">
                  <HeroMetric
                    label="Đã duyệt"
                    value={approvedCount}
                    meta="Sẵn sàng cho các bước tiếp theo"
                  />
                  <HeroMetric
                    label="Chưa duyệt"
                    value={pendingCount}
                    meta="Đang chờ xét duyệt"
                  />
                  <HeroMetric
                    label="Đang hoạt động"
                    value={activeCount}
                    meta="Hiện vẫn còn hiệu lực"
                  />
                  <HeroMetric
                    label="Ngừng hoạt động"
                    value={inactiveCount}
                    meta="Đã bị tắt hoặc tạm ngưng"
                  />
                </div>
              </Card>
            </div>
          </Section>

          <Section
            title={VI.projects.listTitle}
            description={`${VI.projects.listDescriptionPrefix} ${filteredProjects.length} ${VI.projects.listDescriptionMiddle} ${projects.length} ${VI.projects.listDescriptionSuffix}`}
          >
            {filteredProjects.length === 0 ? (
              <EmptyState
                title={VI.projects.emptyTitle}
                description={VI.projects.emptyDescription}
              />
            ) : (
              <div className="stack-md">
                <div className="row-wrap">
                  <StatusBadge
                    label={`Hiển thị: ${filteredProjects.length}`}
                    status="info"
                  />
                  <StatusBadge
                    label={`Tổng dữ liệu: ${projects.length}`}
                    status="default"
                  />
                  {search.trim() ? (
                    <StatusBadge
                      label={`Từ khóa: ${search}`}
                      status="warning"
                    />
                  ) : null}
                </div>

                <div className="page-grid-project-cards">
                  {filteredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </Section>
        </>
      )}
    </div>
  );
}