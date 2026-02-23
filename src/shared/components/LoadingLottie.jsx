import Lottie from "lottie-react"
import sandy_loading from "@/assets/Sandy_Loading.json"

const LoadingLottie = () => {
  return (
    <div className="flex flex-col items-center justify-center py-5">
      <Lottie
        animationData={sandy_loading}
        loop={true}
        style={{ width: 300, height: 300 }}
        className="mx-auto"
      />
      <p className="mt-2 text-lg text-center font-semibold">Loading...</p>

    </div>
  )
}

export default LoadingLottie
