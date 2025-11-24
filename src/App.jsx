
import './App.css'
import './index.css'
import Card from './cards/Card'
function App() {

  const jobdata = [
  {
 
    company: "Tech Mahindra",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/34/Tech_Mahindra_New_Logo.svg",
    time: "2 hours ago",
    title: "Senior Java Developer",
    tags: ["Senior Level", "Full Time"],
    city: "Noida",
    
    saved: false
  },
  {
   
    company: "Infosys",
    logo: "https://www.reuters.com/resizer/v2/IK7236HTRVIF5LHRAYWSUV2ZWA.jpg?auth=d7ea497512b334fa353d9ac5e7f9a3170c49972d751b5aad6e38359e0c0dcc99&width=720&quality=80",
    time: "6 minutes ago",
    title: "ReactJS Frontend Developer",
    tags: ["Junior Level", "Full Time"],
    city: "Bangalore",
   
    saved: true
  },
  {

    company: "Wipro",
    logo: "https://1000logos.net/wp-content/uploads/2021/05/Wipro-logo.png",
    time: "1 day ago",
    title: "Python Backend Engineer",
    tags: ["Senior Level", "Remote"],
    city: "Hyderabad",
   
    saved: false
  },
  {
 
    company: "TCS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Tata_Consultancy_Services_old_logo.svg",
    time: "30 minutes ago",
    title: "Full Stack Developer",
    tags: ["Mid Level", "Full Time"],
    city: "Pune",
   
    saved: false
  },
  {
  
    company: "Capgemini",
    logo: "https://1000logos.net/wp-content/uploads/2021/08/Capgemini-Logo.png",
    time: "12 hours ago",
    title: "Cloud Engineer (AWS)",
    tags: ["Mid Level", "Hybrid"],
    city: "Gurugram",
    saved: true
  },
  {
    
    company: "HCL Technologies",
    logo: "https://images.financialexpressdigital.com/2022/09/hcl1.jpg?quality=100&w=1024",
    time: "45 minutes ago",
    title: "Software Tester (QA)",
    tags: ["Junior Level", "Full Time"],
    city: "Chennai",
    
    saved: false
  }
];
console.log(jobdata)

 
  return (
    <div className='parent'>
    {jobdata.map(function(elem){
      return <Card companyname={elem.company} mycity={elem.city}
       tags={elem.tags} titles={elem.title} logo={elem.logo} time={elem.time}/>
    })}
    </div>
  )
} 

export default App
