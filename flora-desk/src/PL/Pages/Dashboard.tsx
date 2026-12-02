import StatCard from "../Components/dashboard/StatCard"
export default function Dashboard() {
  return (
    <div className="grow bg-[#d9ebd9] ">

       <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 p-5">
        <StatCard/>
        <StatCard/>
        <StatCard/>
        <StatCard/>
        </div>
    </div>
  )
}
