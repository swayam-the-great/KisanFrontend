import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Header from "@/components/Layout/Header";
import { useToast } from "@/hooks/use-toast";
import { MapPin, User, TreePine, Settings } from "lucide-react";

type UserRole = "farmer" | "krishi_kendra" | "agricultural_officer";
type SoilType = "clay" | "sandy" | "loamy" | "black_cotton" | "red_laterite";
type WaterSource = "rainwater" | "bore_well" | "canal" | "river" | "tank";

interface ProfileData {
  // Step 1: Personal Info
  name: string;
  phone: string;
  email: string;
  role: UserRole;
  
  // Step 2: Location
  state: string;
  district: string;
  village: string;
  
  // Step 3: Farm Info
  farmSize: string;
  soilType: SoilType;
  waterSource: WaterSource;
  mainCrop: string;
  
  // Step 4: Preferences
  language: string;
  notifications: boolean;
}

const ProfileSetup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [profileData, setProfileData] = useState<ProfileData>({
    name: "",
    phone: "",
    email: "",
    role: "farmer",
    state: "",
    district: "",
    village: "",
    farmSize: "",
    soilType: "loamy",
    waterSource: "rainwater",
    mainCrop: "",
    language: "english",
    notifications: true
  });

  useEffect(() => {
    // Load temp user data from signup
    const tempData = localStorage.getItem("tempUserData");
    if (tempData) {
      const userData = JSON.parse(tempData);
      setProfileData(prev => ({
        ...prev,
        name: userData.name,
        phone: userData.phone,
        email: userData.email
      }));
    }
  }, []);

  const steps = [
    { 
      number: 1, 
      title: "Personal Information", 
      icon: User,
      description: "Tell us about yourself"
    },
    { 
      number: 2, 
      title: "Location Details", 
      icon: MapPin,
      description: "Where is your farm located?"
    },
    { 
      number: 3, 
      title: "Farm Information", 
      icon: TreePine,
      description: "Details about your farming"
    },
    { 
      number: 4, 
      title: "Preferences", 
      icon: Settings,
      description: "Customize your experience"
    }
  ];

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        if (!profileData.name || !profileData.phone || !profileData.email || !profileData.role) {
          toast({
            title: "Required Fields Missing",
            description: "Please fill in all required fields",
            variant: "destructive"
          });
          return false;
        }
        break;
      case 2:
        if (!profileData.state || !profileData.district || !profileData.village) {
          toast({
            title: "Location Required",
            description: "Please provide your complete location details",
            variant: "destructive"
          });
          return false;
        }
        break;
      case 3:
        if (!profileData.farmSize || !profileData.mainCrop) {
          toast({
            title: "Farm Details Required",
            description: "Please provide your farm information",
            variant: "destructive"
          });
          return false;
        }
        break;
    }
    return true;
  };

  const handleSubmit = () => {
    // Save complete profile
    localStorage.setItem("userProfile", JSON.stringify(profileData));
    localStorage.removeItem("tempUserData");
    
    toast({
      title: "Profile Complete!",
      description: "Welcome to Digital Agriculture Advisor",
    });
    
    navigate("/dashboard");
  };

  const progress = (currentStep / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header title="Profile Setup" showLogo={false} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="max-w-2xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-heading font-bold text-foreground">
                Complete Your Profile
              </h2>
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of 4
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Indicator */}
          <div className="flex justify-between mb-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex flex-col items-center space-y-2 ${
                  currentStep >= step.number ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                    currentStep >= step.number
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-muted-foreground"
                  }`}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium">{step.title}</p>
                </div>
              </div>
            ))}
          </div>

          <Card className="shadow-form">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {currentStep === 1 && <User className="w-5 h-5" />}
                {currentStep === 2 && <MapPin className="w-5 h-5" />}
                {currentStep === 3 && <TreePine className="w-5 h-5" />}
                {currentStep === 4 && <Settings className="w-5 h-5" />}
                <span>{steps[currentStep - 1].title}</span>
              </CardTitle>
              <CardDescription>{steps[currentStep - 1].description}</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      placeholder="Enter your email address"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="role">Your Role *</Label>
                    <Select
                      value={profileData.role}
                      onValueChange={(value: UserRole) => setProfileData({ ...profileData, role: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="farmer">Farmer</SelectItem>
                        <SelectItem value="krishi_kendra">Krishi Kendra Officer</SelectItem>
                        <SelectItem value="agricultural_officer">Agricultural Officer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 2: Location Details */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Select
                      value={profileData.state}
                      onValueChange={(value) => setProfileData({ ...profileData, state: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="punjab">Punjab</SelectItem>
                        <SelectItem value="haryana">Haryana</SelectItem>
                        <SelectItem value="uttar_pradesh">Uttar Pradesh</SelectItem>
                        <SelectItem value="gujarat">Gujarat</SelectItem>
                        <SelectItem value="rajasthan">Rajasthan</SelectItem>
                        <SelectItem value="madhya_pradesh">Madhya Pradesh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="district">District *</Label>
                    <Input
                      id="district"
                      value={profileData.district}
                      onChange={(e) => setProfileData({ ...profileData, district: e.target.value })}
                      placeholder="Enter your district"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="village">Village/City *</Label>
                    <Input
                      id="village"
                      value={profileData.village}
                      onChange={(e) => setProfileData({ ...profileData, village: e.target.value })}
                      placeholder="Enter your village or city"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Farm Information */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="farmSize">Farm Size (in acres) *</Label>
                      <Input
                        id="farmSize"
                        value={profileData.farmSize}
                        onChange={(e) => setProfileData({ ...profileData, farmSize: e.target.value })}
                        placeholder="e.g., 5.5"
                        type="number"
                        step="0.1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="mainCrop">Main Crop *</Label>
                      <Input
                        id="mainCrop"
                        value={profileData.mainCrop}
                        onChange={(e) => setProfileData({ ...profileData, mainCrop: e.target.value })}
                        placeholder="e.g., Rice, Wheat, Cotton"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="soilType">Soil Type</Label>
                      <Select
                        value={profileData.soilType}
                        onValueChange={(value: SoilType) => setProfileData({ ...profileData, soilType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="clay">Clay Soil</SelectItem>
                          <SelectItem value="sandy">Sandy Soil</SelectItem>
                          <SelectItem value="loamy">Loamy Soil</SelectItem>
                          <SelectItem value="black_cotton">Black Cotton Soil</SelectItem>
                          <SelectItem value="red_laterite">Red Laterite Soil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="waterSource">Primary Water Source</Label>
                      <Select
                        value={profileData.waterSource}
                        onValueChange={(value: WaterSource) => setProfileData({ ...profileData, waterSource: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="rainwater">Rainwater</SelectItem>
                          <SelectItem value="bore_well">Bore Well</SelectItem>
                          <SelectItem value="canal">Canal</SelectItem>
                          <SelectItem value="river">River</SelectItem>
                          <SelectItem value="tank">Tank/Pond</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Preferences */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Preferred Language</Label>
                    <Select
                      value={profileData.language}
                      onValueChange={(value) => setProfileData({ ...profileData, language: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi (Coming Soon)</SelectItem>
                        <SelectItem value="marathi">Marathi (Coming Soon)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Notification Preferences</h4>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profileData.notifications}
                          onChange={(e) => setProfileData({ ...profileData, notifications: e.target.checked })}
                          className="rounded border-border"
                        />
                        <span className="text-sm">
                          Receive weather alerts, market updates, and farming advisories
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button
                  variant="secondary"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                
                <Button onClick={handleNext}>
                  {currentStep === 4 ? "Complete Setup" : "Next"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ProfileSetup;