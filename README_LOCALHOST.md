# Bộ deploy localhost cho 5 smart contract chính

Bundle này chỉ phục vụ chạy trên mạng local với Hardhat.
Không cần `.env`, không cần private key thật, không cần RPC ngoài.

## 1) Cài thư viện

```bash
npm install
```

## 2) Compile contract

```bash
npm run compile
```

## 3) Mở blockchain local

Mở terminal 1:

```bash
npm run node
```

Hardhat sẽ tạo local chain tại `http://127.0.0.1:8545` và in ra danh sách account test.

## 4) Deploy contract lên localhost

Mở terminal 2:

```bash
npm run deploy
```

Kết quả deploy sẽ được lưu vào:

```text
deployments/localhost.json
```

## 5) Nạp dữ liệu demo

```bash
npm run seed
```

Script seed sẽ:
- thêm 3 project mẫu
- tự approve luôn project để bạn demo voting/treasury nhanh hơn

## 6) Thông số mặc định hiện tại

Trong `scripts/deploy-local.js` đang để:

- `rate = 1000` → 1 ETH = 1000 GRANT
- `softCap = 10 ETH`
- `hardCap = 20 ETH`
- sale bắt đầu sau 30 giây kể từ lúc deploy
- sale kéo dài 7 ngày

Muốn đổi thì sửa trực tiếp object `CONFIG` trong file `scripts/deploy-local.js`.

## 7) Thứ tự dùng khi demo

1. deploy contract
2. seed project mẫu
3. dùng account khác gọi `buyTokens()` trên `GrantCrowdsale`
4. mỗi account tự gọi `delegate(ownAddress)` trên `GrantToken`
5. owner tạo voting round bằng `GrantVoting.createVotingRound(...)`
6. người dùng vote
7. owner gọi `GrantTreasury.allocateFunds(...)`
8. owner gọi `GrantTreasury.releaseFunds(...)`

## 8) Lưu ý quan trọng

- Nếu bạn dùng MetaMask để test, hãy add network local `http://127.0.0.1:8545`.
- Muốn account test hiện trong MetaMask, import private key mà Hardhat node in ra.
- `GrantToken` dùng `ERC20Votes`, nên user phải tự `delegate` thì mới có voting power.
- Crowdsale chỉ nhận ETH trong thời gian sale đang mở.
