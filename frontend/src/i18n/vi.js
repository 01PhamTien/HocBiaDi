export const VI = {
  nav: {
    dashboard: "Tổng quan",
    crowdsale: "Gây quỹ",
    projects: "Dự án",
    voting: "Bỏ phiếu",
    treasury: "Ngân quỹ",
    admin: "Quản trị",
  },
  header: {
    title: "Hệ thống gây quỹ và phân bổ tài trợ dự án",
    subtitle: "Ứng dụng gây quỹ, bỏ phiếu và giải ngân quỹ trên blockchain",
},
  common: {
    reloadData: "Tải lại dữ liệu",
    connectWallet: "Kết nối MetaMask",
    ownerOnly: "Chỉ dành cho chủ sở hữu",
    localhostControls: "Điều khiển quản trị trên localhost",
    success: "Thành công",
    failed: "Thất bại",
  },

  admin: {
    title: "Quản trị hệ thống",
    description: "Trang điều khiển các chức năng quản trị on-chain",

    connectedWarning:
      "Vui lòng dùng đúng ví owner/deployer để thực hiện các thao tác quản trị.",
    disconnectedWarning: "Vui lòng kết nối ví owner/deployer trước.",

    projectSectionTitle: "Quản lý dự án",
    projectSectionDescription:
      "Thêm dự án mới và cập nhật trạng thái phê duyệt/hoạt động",

    addProjectTitle: "Thêm dự án",
    projectName: "Tên dự án",
    projectDescription: "Mô tả",
    metadataUri: "Metadata URI",
    recipientAddress: "Địa chỉ nhận quỹ",
    requestedAmount: "Kinh phí đề xuất (ETH)",
    addProjectButton: "Thêm dự án",

    approvalTitle: "Cập nhật phê duyệt",
    projectId: "Mã dự án",
    approvalStatus: "Trạng thái phê duyệt",
    approved: "Đã phê duyệt",
    notApproved: "Chưa phê duyệt",
    setApprovalButton: "Cập nhật phê duyệt",

    activeTitle: "Cập nhật hoạt động",
    activeStatus: "Trạng thái hoạt động",
    active: "Đang hoạt động",
    inactive: "Ngừng hoạt động",
    setActiveButton: "Cập nhật hoạt động",

    votingSectionTitle: "Quản lý bỏ phiếu",
    votingSectionDescription:
      "Tạo vòng bỏ phiếu mới và chốt vòng bỏ phiếu đã kết thúc",
    createRoundTitle: "Tạo vòng bỏ phiếu",
    startDelay: "Độ trễ bắt đầu (giây)",
    duration: "Thời lượng (giây)",
    projectIds: "Danh sách mã dự án",
    createRoundButton: "Tạo vòng bỏ phiếu",
    finalizeRoundTitle: "Chốt vòng bỏ phiếu",
    roundId: "Mã vòng bỏ phiếu",
    finalizeRoundButton: "Chốt vòng bỏ phiếu",

    treasurySectionTitle: "Quản lý ngân quỹ",
    treasurySectionDescription: "Phân bổ và giải ngân quỹ cho các dự án",
    allocateTitle: "Phân bổ quỹ",
    allocateAmount: "Số tiền phân bổ (ETH)",
    allocateButton: "Phân bổ quỹ",
    releaseTitle: "Giải ngân",
    releaseAmount: "Số tiền giải ngân (ETH)",
    releaseNote: "Ghi chú giải ngân",
    releaseButton: "Giải ngân",
    pauseTreasury: "Tạm dừng ngân quỹ",
    unpauseTreasury: "Mở lại ngân quỹ",

    crowdsaleSectionTitle: "Quản lý gây quỹ",
    crowdsaleSectionDescription:
      "Điều khiển đợt gây quỹ và cập nhật các tham số cơ bản",
    saleActionsTitle: "Thao tác gây quỹ",
    finalizeSale: "Chốt đợt gây quỹ",
    pauseSale: "Tạm dừng gây quỹ",
    resumeSale: "Tiếp tục gây quỹ",
    setRateTitle: "Cập nhật tỷ lệ",
    newRate: "Tỷ lệ mới",
    setRateButton: "Cập nhật tỷ lệ",
    setCapsTitle: "Cập nhật mức huy động",
    softCap: "Mức huy động tối thiểu (ETH)",
    hardCap: "Mức huy động tối đa (ETH)",
    setCapsButton: "Cập nhật mức huy động",

    successAddProject: "Thêm dự án thành công",
    successSetApproval: "Cập nhật trạng thái phê duyệt thành công",
    successSetActive: "Cập nhật trạng thái hoạt động thành công",
    successCreateRound: "Tạo vòng bỏ phiếu thành công",
    successFinalizeRound: "Chốt vòng bỏ phiếu thành công",
    successAllocate: "Phân bổ quỹ thành công",
    successRelease: "Giải ngân thành công",
    successPauseTreasury: "Tạm dừng ngân quỹ thành công",
    successUnpauseTreasury: "Mở lại ngân quỹ thành công",
    successFinalizeSale: "Chốt đợt gây quỹ thành công",
    successPauseSale: "Tạm dừng gây quỹ thành công",
    successResumeSale: "Tiếp tục gây quỹ thành công",
    successSetRate: "Cập nhật tỷ lệ quy đổi thành công",
    successSetCaps: "Cập nhật mức huy động thành công",
  },


  dashboard: {
    title: "Tổng quan",
    description: "Tổng quan hệ thống gây quỹ và phân bổ tài trợ dự án trên localhost",
    reload: "Tải lại dữ liệu",

    systemOverview: "Tổng quan dữ liệu",

    ethRaised: "Số ETH đã huy động",
    tokensSold: "Số token đã bán",
    projects: "Số lượng dự án",
    treasuryBalance: "Số dư ngân quỹ",
    totalRequested: "Tổng vốn đề xuất",
    disbursements: "Số lần giải ngân",

    hardCap: "Mức huy động tối đa",
    rateLabel: "Tỷ lệ: 1 ETH =",
    approved: "Đã phê duyệt",
    active: "Đang hoạt động",
    available: "Có thể phân bổ",
    totalRequestedSubtitle: "Tổng số vốn các dự án đề xuất",
    totalDisbursementsSubtitle: "Tổng số lần giải ngân",

    crowdsaleProgress: "Tiến độ gây quỹ",
    saleProgress: "Tiến độ gây quỹ",
    saleWindow: "Thời gian gây quỹ",
    softCapProgress: "Tiến độ đạt mức tối thiểu",
    hardCapProgress: "Tiến độ đạt mức tối đa",

    status: "Trạng thái",
    softCap: "Mức huy động tối thiểu",
    hardCapText: "Mức huy động tối đa",
    startTime: "Thời điểm bắt đầu",
    endTime: "Thời điểm kết thúc",
    finalized: "Đã chốt",
    yes: "Có",
    no: "Chưa",

    projectSummary: "Tóm tắt dự án",
    projectSummaryDescription: "Danh sách nhanh các dự án hiện có trong hệ thống",
    noProjectsTitle: "Chưa có dự án nào",
    noProjectsDescription: "Hãy seed dữ liệu hoặc thêm dự án trong phần Quản trị.",

    approvedStatus: "Đã phê duyệt",
    pendingStatus: "Chờ xử lý",
    activeStatus: "Đang hoạt động",
    inactiveStatus: "Ngừng hoạt động",
    requested: "Kinh phí đề xuất",
    allocated: "Kinh phí đã phân bổ",
    recipient: "Địa chỉ nhận quỹ",

    recentDisbursements: "Giải ngân gần đây",
    recentDisbursementsDescription: "5 lần giải ngân gần nhất từ ngân quỹ",
    noDisbursementsTitle: "Chưa có giải ngân",
    noDisbursementsDescription: "Khi giải ngân từ trang Quản trị, dữ liệu sẽ hiển thị tại đây.",
    amount: "Số tiền",
    note: "Ghi chú",

    notConnectedTitle: "Chưa kết nối ví",
    notConnectedDescription: "Vui lòng kết nối MetaMask để xem dữ liệu tổng quan.",
    loading: "Đang tải dữ liệu tổng quan...",

    statusLabels: {
        finalized: "Đã chốt",
        notStarted: "Chưa bắt đầu",
        ended: "Đã kết thúc",
        active: "Đang diễn ra",
    },
 },

  crowdsale: {
  title: "Gây quỹ",
  description: "Mua token GRANT bằng ETH trên mạng localhost",
  reload: "Tải lại dữ liệu",

  notConnectedMessage:
    "Vui lòng kết nối MetaMask để xem dữ liệu gây quỹ và mua token.",
  loading: "Đang tải dữ liệu gây quỹ...",

  overviewTitle: "Thông tin đợt gây quỹ",
  rate: "Tỷ lệ quy đổi",
  ethRaised: "ETH đã huy động",
  tokensSold: "Token đã bán",
  caps: "Ngưỡng huy động",
  softCapHardCap: "Mức tối thiểu / Mức tối đa",
  softCapProgress: "Tiến độ đạt mức tối thiểu",
  hardCapProgress: "Tiến độ đạt mức tối đa",

  timeWindowTitle: "Thời gian diễn ra",
  startTime: "Thời điểm bắt đầu",
  endTime: "Thời điểm kết thúc",
  finalized: "Đã chốt",
  yes: "Có",
  no: "Chưa",

  buyTitle: "Mua token GRANT",
  buyDescription: "Nhập số ETH bạn muốn dùng để mua token",
  inputEthPlaceholder: "Nhập số ETH",
  buying: "Đang mua...",
  buyButton: "Mua token",

  estimateTitle: "Ước tính nhận được",
  estimateNote: "Tính theo tỷ lệ quy đổi hiện tại của đợt gây quỹ",

  notesTitle: "Lưu ý",
  notes: {
    metamask: "MetaMask phải đang kết nối vào Hardhat localhost.",
    chainId: "Chain ID nên là 31337.",
    inactiveSale:
      "Nếu đợt gây quỹ chưa bắt đầu hoặc đã kết thúc, giao dịch sẽ bị từ chối.",
  },

  statusLabels: {
    finalized: "Đã chốt",
    notStarted: "Chưa bắt đầu",
    ended: "Đã kết thúc",
    active: "Đang diễn ra",
  },

  successBuy: "Mua token thành công",
  invalidEth: "Vui lòng nhập số ETH hợp lệ",
  failedBuy: "Mua token thất bại",
},

  projects: {
  title: "Dự án",
  description: "Danh sách các dự án xin tài trợ trong hệ thống",
  reload: "Tải lại dự án",

  total: "Tổng số",
  approved: "Đã phê duyệt",
  active: "Đang hoạt động",

  notConnectedTitle: "Chưa kết nối ví",
  notConnectedDescription: "Vui lòng kết nối MetaMask để đọc dữ liệu dự án.",
  loading: "Đang tải danh sách dự án...",

  searchFilterTitle: "Tìm kiếm và lọc",
  searchPlaceholder: "Tìm theo tên hoặc mô tả dự án...",

  filterAll: "Tất cả",
  filterApproved: "Đã phê duyệt",
  filterNotApproved: "Chưa phê duyệt",
  filterActive: "Đang hoạt động",
  filterInactive: "Ngừng hoạt động",

  listTitle: "Danh sách dự án",
  listDescriptionPrefix: "Hiển thị",
  listDescriptionMiddle: "/",
  listDescriptionSuffix: "dự án",

  emptyTitle: "Không có dự án phù hợp",
  emptyDescription: "Thử đổi từ khóa tìm kiếm hoặc bộ lọc.",

  notApprovedStatus: "Chưa phê duyệt",
  },

  voting: {
    title: "Bỏ phiếu",
    description: "Bỏ phiếu cho các dự án bằng token GRANT",

    roundId: "Mã vòng bỏ phiếu",
    reload: "Tải lại dữ liệu bỏ phiếu",
    delegating: "Đang ủy quyền...",
    delegateToSelf: "Ủy quyền cho chính mình",

    defaultWarning:
        "Bạn cần mua token và ủy quyền trước khi quản trị viên tạo vòng bỏ phiếu mới để quyền biểu quyết được ghi nhận chính xác.",

    notConnectedTitle: "Chưa kết nối ví",
    notConnectedDescription: "Vui lòng kết nối MetaMask để xem và tham gia bỏ phiếu.",
    loading: "Đang tải dữ liệu bỏ phiếu...",

    overviewTitle: "Tổng quan bỏ phiếu",
    tokenBalance: "Số dư token",
    votingPower: "Quyền biểu quyết",
    remainingPower: "Quyền biểu quyết còn lại",
    totalVoteInput: "Tổng số phiếu đã nhập",

    roundInfoTitle: "Thông tin vòng bỏ phiếu",
    roundNotFoundTitle: "Không tìm thấy vòng bỏ phiếu",
    roundNotFoundDescription:
        "Hãy nhập đúng mã vòng bỏ phiếu hoặc tạo vòng mới trong phần Quản trị.",

    round: "Vòng bỏ phiếu",
    status: "Trạng thái",
    startTime: "Thời điểm bắt đầu",
    endTime: "Thời điểm kết thúc",
    snapshotBlock: "Block chụp dữ liệu",
    finalized: "Đã chốt",
    yes: "Có",
    no: "Chưa",

    allocationTitle: "Phân bổ phiếu bầu",
    allocationDescription: "Phân bổ số phiếu cho các dự án trong vòng hiện tại",
    noEligibleProjectsTitle: "Chưa có dự án đủ điều kiện",
    noEligibleProjectsDescription: "Vòng này chưa có dự án nào để bỏ phiếu.",

    project: "Dự án",
    votes: "phiếu",
    requested: "Kinh phí đề xuất",
    voteAmount: "Số phiếu bầu",
    votePlaceholder: "Nhập số phiếu",
    missingProject: "Không tìm thấy thông tin chi tiết của dự án.",

    totalVotesEntered: "Tổng phiếu đang nhập",
    overVotingPower: "Vượt quá quyền biểu quyết",
    voteAmountValid: "Số phiếu hợp lệ",
    roundNotVotable: "Vòng bỏ phiếu hiện tại không còn ở trạng thái có thể bỏ phiếu.",
    voteExceededMessagePrefix: "Tổng phiếu",
    voteExceededMessageMiddle: "đang vượt Quyền biểu quyết còn lại",
    submitting: "Đang gửi phiếu...",
    submitVote: "Gửi phiếu bầu",

    rankingTitle: "Xếp hạng dự án",
    rankingDescription: "Thứ tự dự án theo số phiếu hiện tại",
    noRankingTitle: "Chưa có dữ liệu xếp hạng",
    noRankingDescription: "Hãy bỏ phiếu hoặc tải lại vòng để xem thứ hạng.",
    currentVotes: "Số phiếu hiện tại",
    leading: "Đang dẫn đầu",
    ranked: "Đang xếp hạng",

    successDelegate: "Ủy quyền biểu quyết thành công",
    failedDelegate: "Ủy quyền biểu quyết thất bại",
    invalidRound: "Không tìm thấy vòng bỏ phiếu hợp lệ",
    inactiveRound: "Vòng bỏ phiếu hiện tại không còn ở trạng thái có thể bỏ phiếu.",
    invalidVoteAmount: "Vui lòng nhập số phiếu hợp lệ",
    successVote: "Gửi phiếu bầu thành công",
    failedVote: "Gửi phiếu bầu thất bại",

    statusLabels: {
        unknown: "Không xác định",
        finalized: "Đã chốt",
        notStarted: "Chưa bắt đầu",
        ended: "Đã kết thúc",
        active: "Đang diễn ra",
    },
  },

  treasury: {
  title: "Ngân quỹ",
  description: "Theo dõi quỹ, phân bổ và giải ngân của hệ thống",
  reload: "Tải lại ngân quỹ",

  projects: "Dự án",
  disbursements: "Giải ngân",
  allocated: "Đã phân bổ",
  released: "Đã giải ngân",

  notConnectedTitle: "Chưa kết nối ví",
  notConnectedDescription: "Vui lòng kết nối MetaMask để đọc dữ liệu ngân quỹ.",
  loading: "Đang tải dữ liệu ngân quỹ...",

  summaryTitle: "Tổng quan ngân quỹ",
  balance: "Số dư ngân quỹ",
  availableToAllocate: "Số quỹ có thể phân bổ",

  projectFundingTitle: "Tài trợ theo dự án",
  projectFundingDescription:
    "Theo dõi kinh phí đề xuất, đã phân bổ và đã giải ngân của từng dự án",

  noProjectsTitle: "Chưa có dự án nào",
  noProjectsDescription:
    "Hãy seed dữ liệu hoặc thêm dự án trong phần Quản trị để xem.",

  requested: "Kinh phí đề xuất",
  recipient: "Địa chỉ nhận quỹ",

  disbursementHistoryTitle: "Lịch sử giải ngân",
  noDisbursementsTitle: "Chưa có lần giải ngân nào",
  noDisbursementsDescription:
    "Khi giải ngân quỹ, lịch sử sẽ hiển thị tại đây.",

  amount: "Số tiền",
  note: "Ghi chú",

  statusLabels: {
    notAllocated: "Chưa phân bổ",
    allocated: "Đã phân bổ",
    partiallyReleased: "Đã giải ngân một phần",
    released: "Đã giải ngân",
    unknown: "Không xác định",
  },
  },
};