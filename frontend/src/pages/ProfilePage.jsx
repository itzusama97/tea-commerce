import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { userService } from "@/services/userService";

export const ProfilePage = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await userService.getCurrentUser();
      const userData = response.data?.user || response.user || response.data || response;
      
      const capitalizedName = userData.name ? 
        userData.name.charAt(0).toUpperCase() + userData.name.slice(1).toLowerCase() : "";
      
      setProfile({
        name: capitalizedName,
        email: userData.email || ""
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="py-4 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm text-[#282828] truncate" style={{fontFamily: 'Montserrat', color: '#282828'}}>
            HOME/PROFILE
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <h1 className="text-3xl font-light mb-12" style={{color: '#282828', fontFamily: 'Prosto One, cursive'}}>
          Profile
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-medium mb-3 uppercase" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                Name
              </label>
              <div className="w-full px-0 py-3 border-0 border-b-2 bg-transparent text-lg" style={{borderColor: '#F4F4F4', color: '#282828'}}>
                {profile.name || 'John Doe'}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-3 uppercase" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                Email
              </label>
              <div className="w-full px-0 py-3 border-0 border-b-2 bg-transparent text-lg" style={{borderColor: '#F4F4F4', color: '#282828'}}>
                {profile.email || 'john.doe@example.com'}
              </div>
            </div>
          </div>
          
          <div className="lg:pl-12">
            <div className="p-8 rounded" style={{backgroundColor: '#F4F4F4'}}>
              <h3 className="text-xl font-light mb-6" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                Account Information
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <span className="font-medium" style={{color: '#282828'}}>Member since:</span>
                  <span className="text-gray-600 ml-2">January 2024</span>
                </div>
                <div>
                  <span className="font-medium" style={{color: '#282828'}}>Total orders:</span>
                  <span className="text-gray-600 ml-2">12</span>
                </div>
                <div>
                  <span className="font-medium" style={{color: '#282828'}}>Account status:</span>
                  <span className="text-green-600 ml-2">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};