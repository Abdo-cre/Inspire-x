import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { SiGoogle, SiFacebook } from "react-icons/si";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-md shadow-lg">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <h1 className="text-3xl font-bold">
                <span className="text-foreground">Inspir</span>
                <span className="text-primary"> X</span>
              </h1>
            </div>

            <h2 className="text-2xl font-semibold mb-2" data-testid="text-welcome-title">
              Welcome to InspirX
            </h2>
            <p className="text-muted-foreground mb-8" data-testid="text-welcome-subtitle">
              Track your weekly sessions in a visual grid. Sign in with Google to get started.
            </p>

            <div className="space-y-3">
              <a href="/api/login">
                <Button 
                  variant="outline" 
                  className="w-full gap-3 h-12"
                  data-testid="button-google-login"
                >
                  <SiGoogle className="h-5 w-5" />
                  Continue with Google
                </Button>
              </a>

              <Button 
                variant="outline" 
                className="w-full gap-3 h-12"
                disabled
                data-testid="button-facebook-login"
              >
                <SiFacebook className="h-5 w-5 text-blue-600" />
                Continue with Facebook
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-8" data-testid="text-terms">
              By continuing, you agree to our{" "}
              <a href="#" className="text-primary hover:underline">Terms of Service</a>
              {" "}and{" "}
              <a href="#" className="text-primary hover:underline">Privacy Policy</a>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
