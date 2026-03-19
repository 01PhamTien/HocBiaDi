import { useMemo, useState } from "react";
import useWallet from "../hooks/useWallet";
import useCrowdsale from "../hooks/useCrowdsale";
import { VI } from "../i18n/vi";

import ConnectWalletButton from "../components/wallet/ConnectWalletButton";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import Loading from "../components/common/Loading";
import MessageBox from "../components/common/MessageBox";
import ProgressBar from "../components/common/ProgressBar";
import StatusBadge from "../components/common/StatusBadge";
import Card from "../components/common/Card";

function formatTime(timestamp) {
  if (!timestamp) return "-";
  return new Date(timestamp * 1000).toLocaleString();
}

function getSaleStatus(startTime, endTime, finalized) {
  const now = Math.floor(Date.now() / 1000);

  if (finalized) {
    return {
      label: VI.crowdsale.statusLabels.finalized,
      status: "default",
    };
  }

  if (now < startTime) {
    return {
      label: VI.crowdsale.statusLabels.notStarted,
      status: "warning",
    };
  }

  if (now > endTime) {
    return {
      label: VI.crowdsale.statusLabels.ended,
      status: "danger",
    };
  }

  return {
    label: VI.crowdsale.statusLabels.active,
    status: "success",
  };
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

export default function CrowdsalePage() {
  const { signer, address, chainId, isConnected, connectWallet } = useWallet();
  const { data, loading, buyTokens, loadCrowdsaleData } = useCrowdsale(signer);

  const [ethAmount, setEthAmount] = useState("");
  const [buying, setBuying] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const saleStatus = useMemo(() => {
    return getSaleStatus(data.startTime, data.endTime, data.finalized);
  }, [data.startTime, data.endTime, data.finalized]);

  const estimatedTokens = useMemo(() => {
    const eth = Number(ethAmount || 0);
    const rate = Number(data.rate || 0);

    if (!Number.isFinite(eth) || !Number.isFinite(rate)) return 0;
    return eth * rate;
  }, [ethAmount, data.rate]);

  const canBuy = useMemo(() => {
    return isConnected && !buying && saleStatus.status === "success";
  }, [isConnected, buying, saleStatus.status]);

  async function handleBuy() {
    try {
      setBuying(true);
      setMessage("");
      setMessageType("info");

      if (!ethAmount || Number(ethAmount) <= 0) {
        setMessage(VI.crowdsale.invalidEth);
        setMessageType("error");
        return;
      }

      await buyTokens(ethAmount);

      setMessage(VI.crowdsale.successBuy);
      setMessageType("success");
      setEthAmount("");
    } catch (error) {
      console.error(error);
      setMessage(error?.reason || error?.message || VI.crowdsale.failedBuy);
      setMessageType("error");
    } finally {
      setBuying(false);
    }
  }

  return (
    <div className="stack-lg">
      <Section
        title={VI.crowdsale.title}
        description={VI.crowdsale.description}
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
              <StatusBadge label={saleStatus.label} status={saleStatus.status} />
              {buying ? (
                <StatusBadge label={VI.crowdsale.buying} status="warning" />
              ) : null}
              <Button variant="secondary" onClick={loadCrowdsaleData}>
                {VI.crowdsale.reload}
              </Button>
            </div>
          </div>

          <Card title="Tổng quan Crowdsale">
            <div className="stack-md">
              <p
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Đây là khu vực mua token GRANT bằng ETH. Người dùng có thể theo
                dõi tiến độ huy động vốn, thời gian diễn ra crowdsale và ước tính
                số token nhận được trước khi gửi giao dịch.
              </p>

              <div className="page-grid-stats">
                <HeroMetric
                  label="Kết nối ví"
                  value={isConnected ? "Đã kết nối" : "Chưa kết nối"}
                  meta={
                    isConnected
                      ? "Ví sẵn sàng để tham gia mua token"
                      : "Cần kết nối ví để tương tác với crowdsale"
                  }
                />
                <HeroMetric
                  label="Mạng"
                  value={chainId ? String(chainId) : "-"}
                  meta="Khuyến nghị sử dụng đúng mạng triển khai contract"
                />
                <HeroMetric
                  label="Trạng thái bán"
                  value={saleStatus.label}
                  meta="Trạng thái được xác định theo thời gian và cờ finalized"
                />
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {!isConnected ? (
        <MessageBox
          message={VI.crowdsale.notConnectedMessage}
          type="warning"
        />
      ) : loading ? (
        <Loading text={VI.crowdsale.loading} />
      ) : (
        <>
          <Section title={VI.crowdsale.overviewTitle}>
            <div className="page-grid-stats">
              <HeroMetric
                label={VI.crowdsale.rate}
                value={`1 ETH = ${data.rate} GRANT`}
              />

              <HeroMetric
                label={VI.crowdsale.ethRaised}
                value={`${data.weiRaised} ETH`}
              />

              <HeroMetric
                label={VI.crowdsale.tokensSold}
                value={`${data.tokensSold} GRANT`}
              />

              <HeroMetric
                label={VI.crowdsale.caps}
                value={`${data.softCap} / ${data.hardCap} ETH`}
                meta={VI.crowdsale.softCapHardCap}
              />
            </div>

            <div className="summary-list" style={{ marginTop: 20 }}>
              <ProgressBar
                value={Number(data.weiRaised)}
                max={Number(data.softCap)}
                label={VI.crowdsale.softCapProgress}
                color="#16A34A"
              />

              <ProgressBar
                value={Number(data.weiRaised)}
                max={Number(data.hardCap)}
                label={VI.crowdsale.hardCapProgress}
                color="#2563EB"
              />
            </div>
          </Section>

          <Section title={VI.crowdsale.timeWindowTitle}>
            <Card title="Mốc thời gian Crowdsale">
              <div className="sale-meta-list">
                <p>
                  <strong>{VI.crowdsale.startTime}:</strong>{" "}
                  {formatTime(data.startTime)}
                </p>
                <p>
                  <strong>{VI.crowdsale.endTime}:</strong>{" "}
                  {formatTime(data.endTime)}
                </p>
                <p>
                  <strong>{VI.crowdsale.finalized}:</strong>{" "}
                  {data.finalized ? VI.crowdsale.yes : VI.crowdsale.no}
                </p>
              </div>
            </Card>
          </Section>

          <Section
            title={VI.crowdsale.buyTitle}
            description={VI.crowdsale.buyDescription}
          >
            <div className="page-grid-split">
              <Card title="Thực hiện mua token">
                <div className="admin-form-grid">
                  <div className="buy-grid">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder={VI.crowdsale.inputEthPlaceholder}
                      value={ethAmount}
                      onChange={(e) => setEthAmount(e.target.value)}
                    />

                    <Button onClick={handleBuy} disabled={!canBuy}>
                      {buying ? VI.crowdsale.buying : VI.crowdsale.buyButton}
                    </Button>
                  </div>

                  {!canBuy && saleStatus.status !== "success" ? (
                    <MessageBox
                      message={VI.crowdsale.notes.inactiveSale}
                      type="warning"
                    />
                  ) : null}

                  {message ? (
                    <MessageBox message={message} type={messageType} />
                  ) : null}
                </div>
              </Card>

              <Card title={VI.crowdsale.estimateTitle}>
                <div className="estimate-card" style={{ maxWidth: "100%" }}>
                  <p className="estimate-card__title">
                    <strong>{VI.crowdsale.estimateTitle}:</strong>
                  </p>
                  <h3 className="estimate-card__value">
                    {estimatedTokens} GRANT
                  </h3>
                  <p className="estimate-card__meta">
                    {VI.crowdsale.estimateNote}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    display: "grid",
                    gap: 10,
                  }}
                >
                  <div className="vote-summary-box">
                    <div>
                      <p className="vote-summary-box__meta">Số ETH nhập vào</p>
                      <h3 className="vote-summary-box__value">
                        {ethAmount || "0"} ETH
                      </h3>
                    </div>

                    <StatusBadge
                      label={saleStatus.label}
                      status={saleStatus.status}
                    />
                  </div>

                  <div className="vote-summary-box">
                    <div>
                      <p className="vote-summary-box__meta">Tỷ lệ hiện tại</p>
                      <h3 className="vote-summary-box__value">
                        {data.rate || 0} GRANT / ETH
                      </h3>
                    </div>

                    <StatusBadge label="Ước tính" status="info" />
                  </div>
                </div>
              </Card>
            </div>
          </Section>

          <Section title={VI.crowdsale.notesTitle}>
            <Card title="Lưu ý khi tham gia Crowdsale">
              <ul className="note-list">
                <li>{VI.crowdsale.notes.metamask}</li>
                <li>{VI.crowdsale.notes.chainId}</li>
                <li>{VI.crowdsale.notes.inactiveSale}</li>
              </ul>
            </Card>
          </Section>
        </>
      )}
    </div>
  );
}