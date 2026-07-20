import { useApp } from "@/context/AppContext";
import { RoleSelection } from "@/screens/RoleSelection";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Index = () => {
  const { role } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (role === 'client') {
      navigate('/client');
    } else if (role === 'worker') {
      navigate('/worker');
    }
  }, [role, navigate]);

  return <RoleSelection />;
};

export default Index;
