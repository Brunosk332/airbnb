'use client'
import ProfileTabs from "./profileTab";
import LogoutHeader from "../components/header/profileHeader";
import { useAuth } from "../context/AuthContext";
import LoadingScreen from "../components/loadingScreen/loadingScreen";
// página principal
export default function ProfilePage() {
  const {loadingFetch} = useAuth();

if (loadingFetch) {
  return <LoadingScreen />;
}
  return (
    <div>
      <LogoutHeader />
      <ProfileTabs />
    </div>
  )
}