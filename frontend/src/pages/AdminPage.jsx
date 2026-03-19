import { useMemo, useState } from "react";
import { Contract, parseEther } from "ethers";
import useWallet from "../hooks/useWallet";
import ConnectWalletButton from "../components/wallet/ConnectWalletButton";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";
import { VI } from "../i18n/vi";

import Section from "../components/common/Section";
import Button from "../components/common/Button";
import MessageBox from "../components/common/MessageBox";
import StatusBadge from "../components/common/StatusBadge";
import Card from "../components/common/Card";

function Field({ label, hint, children }) {
  return (
    <div className="admin-field">
      <label className="admin-field__label">{label}</label>
      {children}
      {hint ? (
        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: "var(--text-muted)",
            lineHeight: 1.5,
          }}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function AdminPanel({ title, description, children, badge, topSpacing = false }) {
  return (
    <div style={{ marginTop: topSpacing ? 18 : 0 }}>
      <Card title={title}>
        <div className="admin-form-grid">
          {(description || badge) && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "flex-start",
                flexWrap: "wrap",
                marginBottom: 6,
              }}
            >
              {description ? (
                <p
                  style={{
                    margin: 0,
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                    maxWidth: 680,
                  }}
                >
                  {description}
                </p>
              ) : (
                <span />
              )}

              {badge || null}
            </div>
          )}

          {children}
        </div>
      </Card>
    </div>
  );
}

function HeroStat({ label, value, hint }) {
  return (
    <div className="stat-card stat-highlight">
      <div className="stat-content">
        <p className="stat-title">{label}</p>
        <div className="stat-value-wrapper">
          <h3 className="stat-value gradient-gold">{value}</h3>
        </div>
        <p className="stat-subtitle">{hint}</p>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const { signer, address, chainId, isConnected, connectWallet } = useWallet();

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [busy, setBusy] = useState(false);

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    metadataURI: "",
    recipient: "",
    requestedAmount: "",
  });

  const [projectApproval, setProjectApproval] = useState({
    projectId: "",
    approved: true,
  });

  const [projectActive, setProjectActive] = useState({
    projectId: "",
    active: true,
  });

  const [roundForm, setRoundForm] = useState({
    startDelaySeconds: "30",
    durationSeconds: "3600",
    projectIds: "1,2,3",
  });

  const [finalizeRoundId, setFinalizeRoundId] = useState("");

  const [allocateForm, setAllocateForm] = useState({
    projectId: "",
    amount: "",
  });

  const [releaseForm, setReleaseForm] = useState({
    projectId: "",
    amount: "",
    note: "",
  });

  const [rateValue, setRateValue] = useState("");
  const [capsForm, setCapsForm] = useState({
    softCap: "",
    hardCap: "",
  });

  const contracts = useMemo(() => {
    if (!signer) return null;

    return {
      registry: new Contract(
        CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.address,
        CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.abi,
        signer
      ),
      voting: new Contract(
        CONTRACTS[LOCAL_CHAIN_ID].GrantVoting.address,
        CONTRACTS[LOCAL_CHAIN_ID].GrantVoting.abi,
        signer
      ),
      treasury: new Contract(
        CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.address,
        CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.abi,
        signer
      ),
      crowdsale: new Contract(
        CONTRACTS[LOCAL_CHAIN_ID].GrantCrowdsale.address,
        CONTRACTS[LOCAL_CHAIN_ID].GrantCrowdsale.abi,
        signer
      ),
    };
  }, [signer]);

  async function runAction(action, successMessage) {
    try {
      setBusy(true);
      setMessage("");
      setMessageType("info");

      const tx = await action();
      await tx.wait();

      setMessage(successMessage);
      setMessageType("success");
    } catch (err) {
      console.error(err);
      setMessage(err?.reason || err?.message || "Thao tác thất bại");
      setMessageType("error");
    } finally {
      setBusy(false);
    }
  }

  async function handleAddProject() {
    if (!contracts) return;

    await runAction(
      () =>
        contracts.registry.addProject(
          projectForm.name,
          projectForm.description,
          projectForm.metadataURI,
          projectForm.recipient,
          parseEther(projectForm.requestedAmount || "0")
        ),
      VI.admin.successAddProject
    );
  }

  async function handleSetProjectApproval() {
    if (!contracts) return;

    await runAction(
      () =>
        contracts.registry.setProjectApproval(
          Number(projectApproval.projectId),
          projectApproval.approved
        ),
      VI.admin.successSetApproval
    );
  }

  async function handleSetProjectActive() {
    if (!contracts) return;

    await runAction(
      () =>
        contracts.registry.setProjectActive(
          Number(projectActive.projectId),
          projectActive.active
        ),
      VI.admin.successSetActive
    );
  }

  async function handleCreateVotingRound() {
    if (!contracts) return;

    const provider = signer.provider;
    const block = await provider.getBlock("latest");
    const now = Number(block.timestamp);

    const startTime = now + Number(roundForm.startDelaySeconds || 0);
    const endTime = startTime + Number(roundForm.durationSeconds || 0);

    const projectIds = roundForm.projectIds
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)
      .map((x) => Number(x));

    await runAction(
      () => contracts.voting.createVotingRound(startTime, endTime, projectIds),
      VI.admin.successCreateRound
    );
  }

  async function handleFinalizeRound() {
    if (!contracts) return;

    await runAction(
      () => contracts.voting.finalizeRound(Number(finalizeRoundId)),
      VI.admin.successFinalizeRound
    );
  }

  async function handleAllocateFunds() {
    if (!contracts) return;

    await runAction(
      () =>
        contracts.treasury.allocateFunds(
          Number(allocateForm.projectId),
          parseEther(allocateForm.amount || "0")
        ),
      VI.admin.successAllocate
    );
  }

  async function handleReleaseFunds() {
    if (!contracts) return;

    await runAction(
      () =>
        contracts.treasury.releaseFunds(
          Number(releaseForm.projectId),
          parseEther(releaseForm.amount || "0"),
          releaseForm.note
        ),
      VI.admin.successRelease
    );
  }

  async function handleTreasuryPause() {
    if (!contracts) return;
    await runAction(() => contracts.treasury.pause(), VI.admin.successPauseTreasury);
  }

  async function handleTreasuryUnpause() {
    if (!contracts) return;
    await runAction(
      () => contracts.treasury.unpause(),
      VI.admin.successUnpauseTreasury
    );
  }

  async function handleFinalizeSale() {
    if (!contracts) return;
    await runAction(
      () => contracts.crowdsale.finalizeSale(),
      VI.admin.successFinalizeSale
    );
  }

  async function handlePauseSale() {
    if (!contracts) return;
    await runAction(() => contracts.crowdsale.pauseSale(), VI.admin.successPauseSale);
  }

  async function handleResumeSale() {
    if (!contracts) return;
    await runAction(
      () => contracts.crowdsale.resumeSale(),
      VI.admin.successResumeSale
    );
  }

  async function handleSetRate() {
    if (!contracts) return;
    await runAction(
      () => contracts.crowdsale.setRate(BigInt(rateValue)),
      VI.admin.successSetRate
    );
  }

  async function handleSetCaps() {
    if (!contracts) return;
    await runAction(
      () =>
        contracts.crowdsale.setCaps(
          parseEther(capsForm.softCap || "0"),
          parseEther(capsForm.hardCap || "0")
        ),
      VI.admin.successSetCaps
    );
  }

  return (
    <div className="stack-lg">
      <Section title={VI.admin.title} description={VI.admin.description}>
        <div className="stack-lg">
          <div className="row-wrap" style={{ justifyContent: "space-between" }}>
            <ConnectWalletButton
              isConnected={isConnected}
              address={address}
              chainId={chainId}
              connectWallet={connectWallet}
            />

            <div className="page-toolbar" style={{ marginTop: 0 }}>
              <StatusBadge label={VI.common.ownerOnly} status="danger" />
              <StatusBadge label={VI.common.localhostControls} status="info" />
              {busy ? <StatusBadge label="Đang xử lý giao dịch" status="warning" /> : null}
            </div>
          </div>

          <Card title="Bảng điều khiển quản trị">
            <div className="stack-md">
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Trang này cho phép quản lý toàn bộ hệ thống: tạo và cập nhật dự án,
                mở vòng bỏ phiếu, điều phối ngân quỹ và điều chỉnh crowdsale. Chỉ
                ví quản trị mới nên thực hiện các thao tác này.
              </p>

              <div className="page-grid-stats">
                <HeroStat
                  label="Quyền truy cập"
                  value={isConnected ? "Đã kết nối" : "Chưa kết nối"}
                  hint={
                    isConnected
                      ? "Ví đã sẵn sàng để gửi giao dịch quản trị"
                      : "Kết nối ví để mở khóa chức năng quản trị"
                  }
                />
                <HeroStat
                  label="Mạng đang dùng"
                  value={chainId ? String(chainId) : "-"}
                  hint="Khuyến nghị sử dụng mạng localhost khi thử nghiệm"
                />
                <HeroStat
                  label="Trạng thái tác vụ"
                  value={busy ? "Đang chạy" : "Sẵn sàng"}
                  hint="Mỗi giao dịch sẽ chờ xác nhận rồi mới báo hoàn tất"
                />
              </div>
            </div>
          </Card>

          <MessageBox
            message={
              isConnected
                ? VI.admin.connectedWarning
                : VI.admin.disconnectedWarning
            }
            type={isConnected ? "warning" : "info"}
          />

          {message ? <MessageBox message={message} type={messageType} /> : null}
        </div>
      </Section>

      {!isConnected ? null : (
        <>
          <Section
            title={VI.admin.projectSectionTitle}
            description={VI.admin.projectSectionDescription}
          >
            <div className="admin-split">
              <AdminPanel
                title={VI.admin.addProjectTitle}
                description="Tạo một dự án mới để đưa vào hệ thống xét duyệt và cấp vốn. Hãy kiểm tra kỹ địa chỉ người nhận và số tiền yêu cầu trước khi gửi giao dịch."
                badge={<StatusBadge label="Tạo mới" status="success" />}
              >
                <Field
                  label={VI.admin.projectName}
                  hint="Tên dự án nên ngắn gọn, rõ mục tiêu tài trợ."
                >
                  <input
                    placeholder={VI.admin.projectName}
                    value={projectForm.name}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, name: e.target.value })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.projectDescription}
                  hint="Mô tả ngắn về tác động xã hội hoặc mục đích của dự án."
                >
                  <input
                    placeholder={VI.admin.projectDescription}
                    value={projectForm.description}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        description: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.metadataUri}
                  hint="Có thể dùng IPFS để lưu metadata minh bạch và bất biến."
                >
                  <input
                    placeholder="ipfs://..."
                    value={projectForm.metadataURI}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        metadataURI: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.recipientAddress}
                  hint="Địa chỉ ví sẽ nhận ngân sách khi dự án được giải ngân."
                >
                  <input
                    placeholder="0x..."
                    value={projectForm.recipient}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        recipient: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.requestedAmount}
                  hint="Nhập số ETH mà dự án yêu cầu."
                >
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.0"
                    value={projectForm.requestedAmount}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        requestedAmount: e.target.value,
                      })
                    }
                  />
                </Field>

                <div className="admin-actions">
                  <Button onClick={handleAddProject} disabled={busy}>
                    {VI.admin.addProjectButton}
                  </Button>
                </div>
              </AdminPanel>

              <div className="admin-form-grid">
                <AdminPanel
                  title={VI.admin.approvalTitle}
                  description="Cập nhật trạng thái xét duyệt để cho phép hoặc từ chối một dự án tham gia hệ thống."
                  badge={<StatusBadge label="Kiểm duyệt" status="warning" />}
                >
                  <Field label={VI.admin.projectId} hint="Nhập ID của dự án cần xét duyệt.">
                    <input
                      type="number"
                      placeholder="Project ID"
                      value={projectApproval.projectId}
                      onChange={(e) =>
                        setProjectApproval({
                          ...projectApproval,
                          projectId: e.target.value,
                        })
                      }
                    />
                  </Field>

                  <Field label={VI.admin.approvalStatus} hint="Chọn trạng thái phê duyệt cho dự án.">
                    <select
                      value={String(projectApproval.approved)}
                      onChange={(e) =>
                        setProjectApproval({
                          ...projectApproval,
                          approved: e.target.value === "true",
                        })
                      }
                    >
                      <option value="true">{VI.admin.approved}</option>
                      <option value="false">{VI.admin.notApproved}</option>
                    </select>
                  </Field>

                  <div className="admin-actions">
                    <Button onClick={handleSetProjectApproval} disabled={busy}>
                      {VI.admin.setApprovalButton}
                    </Button>
                  </div>
                </AdminPanel>

                <AdminPanel
                  title={VI.admin.activeTitle}
                  description="Bật hoặc tắt trạng thái hoạt động của dự án mà không cần xóa dữ liệu đã lưu."
                  badge={<StatusBadge label="Kích hoạt" status="info" />}
                >
                  <Field label={VI.admin.projectId} hint="Nhập ID của dự án cần cập nhật trạng thái.">
                    <input
                      type="number"
                      placeholder="Project ID"
                      value={projectActive.projectId}
                      onChange={(e) =>
                        setProjectActive({
                          ...projectActive,
                          projectId: e.target.value,
                        })
                      }
                    />
                  </Field>

                  <Field label={VI.admin.activeStatus} hint="Dự án không hoạt động sẽ bị loại khỏi một số thao tác của hệ thống.">
                    <select
                      value={String(projectActive.active)}
                      onChange={(e) =>
                        setProjectActive({
                          ...projectActive,
                          active: e.target.value === "true",
                        })
                      }
                    >
                      <option value="true">{VI.admin.active}</option>
                      <option value="false">{VI.admin.inactive}</option>
                    </select>
                  </Field>

                  <div className="admin-actions">
                    <Button onClick={handleSetProjectActive} disabled={busy}>
                      {VI.admin.setActiveButton}
                    </Button>
                  </div>
                </AdminPanel>
              </div>
            </div>
          </Section>

          <Section
            title={VI.admin.votingSectionTitle}
            description={VI.admin.votingSectionDescription}
          >
            <div className="admin-split-even">
              <AdminPanel
                title={VI.admin.createRoundTitle}
                description="Khởi tạo một vòng bỏ phiếu mới với thời gian bắt đầu, thời lượng và danh sách project ID được phép tham gia."
                badge={<StatusBadge label="Voting" status="success" />}
              >
                <Field
                  label={VI.admin.startDelay}
                  hint="Số giây tính từ thời điểm hiện tại đến khi vòng vote bắt đầu."
                >
                  <input
                    type="number"
                    value={roundForm.startDelaySeconds}
                    onChange={(e) =>
                      setRoundForm({
                        ...roundForm,
                        startDelaySeconds: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.duration}
                  hint="Tổng thời lượng của vòng vote, tính bằng giây."
                >
                  <input
                    type="number"
                    value={roundForm.durationSeconds}
                    onChange={(e) =>
                      setRoundForm({
                        ...roundForm,
                        durationSeconds: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.projectIds}
                  hint="Nhập danh sách ID cách nhau bằng dấu phẩy. Ví dụ: 1,2,3"
                >
                  <input
                    placeholder="1,2,3"
                    value={roundForm.projectIds}
                    onChange={(e) =>
                      setRoundForm({
                        ...roundForm,
                        projectIds: e.target.value,
                      })
                    }
                  />
                </Field>

                <div className="admin-actions">
                  <Button onClick={handleCreateVotingRound} disabled={busy}>
                    {VI.admin.createRoundButton}
                  </Button>
                </div>
              </AdminPanel>

              <AdminPanel
                title={VI.admin.finalizeRoundTitle}
                description="Đóng vòng bỏ phiếu sau khi kết thúc để chốt kết quả và chuẩn bị cho giai đoạn phân bổ quỹ."
                badge={<StatusBadge label="Kết thúc round" status="warning" />}
              >
                <Field
                  label={VI.admin.roundId}
                  hint="Chỉ finalize round đã đủ điều kiện kết thúc."
                >
                  <input
                    type="number"
                    placeholder="Round ID"
                    value={finalizeRoundId}
                    onChange={(e) => setFinalizeRoundId(e.target.value)}
                  />
                </Field>

                <div className="admin-actions">
                  <Button
                    variant="warning"
                    onClick={handleFinalizeRound}
                    disabled={busy}
                  >
                    {VI.admin.finalizeRoundButton}
                  </Button>
                </div>
              </AdminPanel>
            </div>
          </Section>

          <Section
            title={VI.admin.treasurySectionTitle}
            description={VI.admin.treasurySectionDescription}
          >
            <div className="admin-split-even">
              <AdminPanel
                title={VI.admin.allocateTitle}
                description="Phân bổ ngân sách đã được duyệt cho một dự án cụ thể trong treasury."
                badge={<StatusBadge label="Phân bổ quỹ" status="info" />}
              >
                <Field label={VI.admin.projectId} hint="ID dự án nhận phần ngân sách được phân bổ.">
                  <input
                    type="number"
                    placeholder="Project ID"
                    value={allocateForm.projectId}
                    onChange={(e) =>
                      setAllocateForm({
                        ...allocateForm,
                        projectId: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field label={VI.admin.allocateAmount} hint="Số ETH cần cấp phát cho dự án.">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.0"
                    value={allocateForm.amount}
                    onChange={(e) =>
                      setAllocateForm({
                        ...allocateForm,
                        amount: e.target.value,
                      })
                    }
                  />
                </Field>

                <div className="admin-actions">
                  <Button onClick={handleAllocateFunds} disabled={busy}>
                    {VI.admin.allocateButton}
                  </Button>
                </div>
              </AdminPanel>

              <AdminPanel
                title={VI.admin.releaseTitle}
                description="Giải ngân trực tiếp cho dự án từ ngân quỹ. Nên ghi chú rõ nội dung mỗi lần release để tiện theo dõi."
                badge={<StatusBadge label="Giải ngân" status="success" />}
              >
                <Field label={VI.admin.projectId} hint="ID dự án sẽ nhận khoản giải ngân.">
                  <input
                    type="number"
                    placeholder="Project ID"
                    value={releaseForm.projectId}
                    onChange={(e) =>
                      setReleaseForm({
                        ...releaseForm,
                        projectId: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field label={VI.admin.releaseAmount} hint="Số ETH cần giải ngân trong đợt này.">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.0"
                    value={releaseForm.amount}
                    onChange={(e) =>
                      setReleaseForm({
                        ...releaseForm,
                        amount: e.target.value,
                      })
                    }
                  />
                </Field>

                <Field label={VI.admin.releaseNote} hint="Ví dụ: Đợt 1, mua thiết bị, chi phí triển khai...">
                  <input
                    placeholder={VI.admin.releaseNote}
                    value={releaseForm.note}
                    onChange={(e) =>
                      setReleaseForm({
                        ...releaseForm,
                        note: e.target.value,
                      })
                    }
                  />
                </Field>

                <div className="admin-actions">
                  <Button
                    variant="success"
                    onClick={handleReleaseFunds}
                    disabled={busy}
                  >
                    {VI.admin.releaseButton}
                  </Button>
                </div>
              </AdminPanel>
            </div>

            <AdminPanel
              title="Điều khiển Treasury"
              description="Các thao tác tạm dừng hoặc mở lại treasury nên chỉ dùng khi cần bảo trì, xử lý sự cố hoặc ngăn giao dịch ngoài ý muốn."
              badge={<StatusBadge label="Hành động nhạy cảm" status="danger" />}
              topSpacing
            >
              <div className="admin-actions">
                <Button
                  variant="danger"
                  onClick={handleTreasuryPause}
                  disabled={busy}
                >
                  {VI.admin.pauseTreasury}
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleTreasuryUnpause}
                  disabled={busy}
                >
                  {VI.admin.unpauseTreasury}
                </Button>
              </div>
            </AdminPanel>
          </Section>

          <Section
            title={VI.admin.crowdsaleSectionTitle}
            description={VI.admin.crowdsaleSectionDescription}
          >
            <div className="admin-split-even">
              <AdminPanel
                title={VI.admin.saleActionsTitle}
                description="Thực hiện các thao tác quản trị trực tiếp lên crowdsale như finalize, pause và resume."
                badge={<StatusBadge label="Crowdsale Control" status="warning" />}
              >
                <div className="admin-form-grid">
                  <Button
                    variant="warning"
                    onClick={handleFinalizeSale}
                    disabled={busy}
                  >
                    {VI.admin.finalizeSale}
                  </Button>

                  <div className="row-wrap">
                    <Button
                      variant="danger"
                      onClick={handlePauseSale}
                      disabled={busy}
                    >
                      {VI.admin.pauseSale}
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleResumeSale}
                      disabled={busy}
                    >
                      {VI.admin.resumeSale}
                    </Button>
                  </div>
                </div>
              </AdminPanel>

              <AdminPanel
                title={VI.admin.setRateTitle}
                description="Cập nhật tỷ lệ quy đổi ETH sang token cho crowdsale."
                badge={<StatusBadge label="Pricing" status="info" />}
              >
                <Field
                  label={VI.admin.newRate}
                  hint="Ví dụ: 1000 nghĩa là 1 ETH đổi được 1000 token, tùy theo logic contract."
                >
                  <input
                    type="number"
                    placeholder="1000"
                    value={rateValue}
                    onChange={(e) => setRateValue(e.target.value)}
                  />
                </Field>

                <div className="admin-actions">
                  <Button onClick={handleSetRate} disabled={busy}>
                    {VI.admin.setRateButton}
                  </Button>
                </div>
              </AdminPanel>
            </div>

            <AdminPanel
              title={VI.admin.setCapsTitle}
              description="Thiết lập soft cap và hard cap cho đợt crowdsale. Hãy đảm bảo hard cap luôn lớn hơn soft cap."
              badge={<StatusBadge label="Funding Limits" status="success" />}
              topSpacing
            >
              <div className="admin-split-even">
                <Field
                  label={VI.admin.softCap}
                  hint="Ngưỡng tối thiểu để crowdsale được xem là đạt mục tiêu."
                >
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.0"
                    value={capsForm.softCap}
                    onChange={(e) =>
                      setCapsForm({ ...capsForm, softCap: e.target.value })
                    }
                  />
                </Field>

                <Field
                  label={VI.admin.hardCap}
                  hint="Ngưỡng tối đa được phép huy động trong crowdsale."
                >
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.0"
                    value={capsForm.hardCap}
                    onChange={(e) =>
                      setCapsForm({ ...capsForm, hardCap: e.target.value })
                    }
                  />
                </Field>
              </div>

              <div className="admin-actions">
                <Button onClick={handleSetCaps} disabled={busy}>
                  {VI.admin.setCapsButton}
                </Button>
              </div>
            </AdminPanel>
          </Section>
        </>
      )}
    </div>
  );
}