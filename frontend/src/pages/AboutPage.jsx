import Section from "../components/common/Section";
import Card from "../components/common/Card";
import StatCard from "../components/common/StatCard";

function FlowStep({ number, title, description }) {
  return (
    <Card>
      <div className="about-step">
        <div className="about-step__number">{number}</div>
        <div className="about-step__content">
          <h3 className="about-step__title">{title}</h3>
          <p className="about-step__description">{description}</p>
        </div>
      </div>
    </Card>
  );
}

export default function AboutPage() {
  return (
    <div className="stack-lg">
      <Section
        title="Về dự án GrantChain"
        description="Nền tảng Mini Grants minh bạch trên Blockchain"
        highlight
      >
        <div className="stack-md">
          <Card title="Tổng quan dự án">
            <p className="about-text">
              GrantChain là một nền tảng ứng dụng công nghệ Blockchain để gây quỹ,
              quản lý tài trợ và phân bổ ngân sách cho các dự án Mini Grants một cách
              minh bạch. Hệ thống kết hợp cơ chế Crowdsale, bỏ phiếu cộng đồng và
              Treasury để đảm bảo dòng tiền và quyết định tài trợ đều có thể theo dõi công khai.
            </p>
          </Card>

          <div className="page-grid-stats">
            <StatCard
              title="Crowdsale"
              value="Gây quỹ"
              subtitle="Người dùng mua token GRANT bằng ETH"
            />
            <StatCard
              title="Voting"
              value="Biểu quyết"
              subtitle="Token được dùng để bỏ phiếu cho dự án"
            />
            <StatCard
              title="Treasury"
              value="Phân bổ quỹ"
              subtitle="Quản lý cấp phát và giải ngân minh bạch"
            />
          </div>
        </div>
      </Section>

      <Section
        title="Mục tiêu của hệ thống"
        description="Giải quyết bài toán gây quỹ và cấp tài trợ minh bạch"
      >
        <Card>
          <div className="stack-sm">
            <p className="about-text">
              Dự án được xây dựng nhằm giải quyết các hạn chế của mô hình gây quỹ truyền thống,
              nơi dữ liệu thường bị quản lý tập trung và khó kiểm chứng.
            </p>

            <ul className="about-list">
              <li>Tăng tính minh bạch trong quá trình huy động và sử dụng quỹ.</li>
              <li>Cho phép cộng đồng tham gia lựa chọn dự án đáng được tài trợ.</li>
              <li>Ghi nhận và theo dõi lịch sử giải ngân trên Blockchain.</li>
              <li>Tạo một mô hình thử nghiệm cho nền tảng Mini Grants phi tập trung.</li>
            </ul>
          </div>
        </Card>
      </Section>

      <Section
        title="Cách hệ thống hoạt động"
        description="Quy trình tổng quát từ gây quỹ đến giải ngân"
      >
        <div className="page-grid-project-cards">
          <FlowStep
            number="01"
            title="Crowdsale"
            description="Người dùng kết nối ví và mua token GRANT bằng ETH trong giai đoạn mở bán."
          />
          <FlowStep
            number="02"
            title="Project Registry"
            description="Các dự án được thêm vào hệ thống và được quản trị viên kiểm duyệt trước khi tham gia."
          />
          <FlowStep
            number="03"
            title="Voting"
            description="Người dùng sử dụng token GRANT để bỏ phiếu cho các dự án đủ điều kiện."
          />
          <FlowStep
            number="04"
            title="Treasury"
            description="Ngân quỹ ghi nhận số tiền được phân bổ và thực hiện giải ngân theo từng dự án."
          />
        </div>
      </Section>

      <Section
        title="Công nghệ sử dụng"
        description="Các thành phần kỹ thuật chính của hệ thống"
      >
        <div className="page-grid-stats">
          <Card title="Blockchain & Smart Contract">
            <ul className="about-list">
              <li>Solidity</li>
              <li>Ethereum</li>
              <li>Hardhat</li>
              <li>Ownable / quản lý quyền admin</li>
            </ul>
          </Card>

          <Card title="Frontend">
            <ul className="about-list">
              <li>React</li>
              <li>Vite</li>
              <li>Ethers.js</li>
              <li>MetaMask</li>
            </ul>
          </Card>

          <Card title="Các module chính">
            <ul className="about-list">
              <li>GrantCrowdsale</li>
              <li>ProjectRegistry</li>
              <li>GrantVoting</li>
              <li>GrantTreasury</li>
            </ul>
          </Card>
        </div>
      </Section>

      <Section
        title="Người phát triển"
        description="Thông tin giới thiệu đồ án / dự án"
      >
        <Card title="Thông tin tác giả">
          <div className="about-author">
            <p><strong>Tên dự án:</strong> GrantChain – Mini Grants Platform</p>
            <p><strong>Nhóm phát triển:</strong> Nhóm 8</p>
            <p><strong>Loại dự án:</strong> Đồ án / Project học tập về Blockchain</p>
            <p><strong>Mục tiêu:</strong> Xây dựng hệ thống gây quỹ, biểu quyết và phân bổ tài trợ minh bạch.</p>
          </div>
        </Card>
      </Section>
    </div>
  );
}