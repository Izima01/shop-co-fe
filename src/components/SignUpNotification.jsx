import { X } from "lucide-react"

const SignUpNotification = () => {
  return (
    <div className="bg-black py-2.5">
        <div className="container mx-auto flex justify-between">
            <p className="w-full text-center text-white text-sm font-light">
                Sign up and get 20% off to your first order.
                {" "}
                <span className="font-medium underline">
                    Sign Up Now
                </span>
            </p>
            <X className="text-white text-xl" />
        </div>
    </div>
  )
}

export default SignUpNotification