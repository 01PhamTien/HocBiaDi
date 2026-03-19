import EmptyState from "../common/EmptyState";
import useWallet from "../../hooks/useWallet";
import useAdmin from "../../hooks/useAdmin";
import Loading from "../common/Loading";

export default function AdminRoute({ children }) {
  const { isConnected } = useWallet();
  const { isAdmin, checkingAdmin } = useAdmin();

  if (!isConnected) {
    return (
      <EmptyState
        title="Chưa kết nối ví"
        description="Bạn cần kết nối ví quản trị để truy cập khu vực admin."
        hint="Hãy kết nối đúng ví owner của hệ thống."
      />
    );
  }

  if (checkingAdmin) {
    return <Loading text="Đang kiểm tra quyền quản trị..." />;
  }

  if (!isAdmin) {
    return (
      <EmptyState
        title="Không có quyền truy cập"
        description="Ví hiện tại không phải ví quản trị của hệ thống."
        hint="Hãy chuyển sang đúng ví admin rồi thử lại."
      />
    );
  }

  return children;
}