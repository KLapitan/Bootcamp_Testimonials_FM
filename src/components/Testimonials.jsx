import { useEffect, useState } from "react"

const Testimonials  = () => {
const [testimonials,setTestimonials] = useState([])




useEffect(() => {
    const fetchTestimonial = async () => {
   ;

      try {
          const response = await fetch(import.meta.env.VITE_DATA_URL);
          if(!response.ok) {
            throw new Error ("Data was unsuccesfully failed!")
          }
          const data  = await response.json();
          setTestimonials(data.testimonials)
          console.log(data)
      } catch (error) {
        console.error("Please try again," ,error)
      }
    
    }

    fetchTestimonial()
},[])


return(
<main  className="h-auto">
<section className="h-screen flex flex-col justify-between ">

{/* background with image */}
<div className=" border bg-[url('/images/pattern-bg.svg')] w-full h-100  bg-size-[90%] bg-no-repeat bg-center  flex justify-center items-center">

<div className="border h-65 w-65 place-self-center flex flex-row overflow-hidden mt-9 shadow-lg">
    {testimonials.map((logo) => (
      <img key={logo.id} src={logo.image} alt="logo.name" className="w-full h-full "/>
    ))}

</div>

</div>

{/* the qoutaion with description */}
<div className="h-auto border">
    <ul className="h-auto flex flex-row border w-50 overflow-hidden ">
  {testimonials.map((item) => (
    <li key={item.id}>
    
    {item.name}</li>
  ))}
    </ul>
</div>



{/* bottom design */}
<div className="border h-25 bg-[url('/images/pattern-curve.svg')] bg-no-repeat bg-contain">

</div>



</section>
</main>
)

}
export default Testimonials