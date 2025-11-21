import Category from "@/Components/Category";
import CourseSlider from "@/Components/CourseSlider";

import Edcare from "@/Components/Edcare";
import Hero from "@/Components/Hero";
import Instructor from "@/Components/Instructor";
import PickCourse from "@/Components/PickCourse";
import TopCard from "@/Components/TopCard";
import Ultimate from "@/Components/Ultimate";
import Image from "next/image";

export default function Home() {
  return (
    <div>
     <div className=" lg:relative">
     <div className="lg:relative lg:z-0">  <Hero></Hero></div>
     <div className="lg:relative lg:z-20">  <Category></Category></div>
     </div>
     <Ultimate></Ultimate>
     <TopCard></TopCard>
     <PickCourse></PickCourse>
     <CourseSlider></CourseSlider>
     <Instructor></Instructor>
     <Edcare></Edcare>
    </div>
  );
}
