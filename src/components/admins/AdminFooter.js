import { FaHeart } from "react-icons/fa";

const AdminFooter = () => {
  return (
    <footer className="nxt-admin-footer">
      <span>
        © {new Date().getFullYear()} Nextro Able. All rights reserved.
      </span>

      <span className="nxt-footer-credit">
        Made with <FaHeart /> for your dashboard
      </span>
    </footer>
  );
};

export default AdminFooter;