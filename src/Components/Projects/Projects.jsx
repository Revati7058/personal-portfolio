
import React from "react";
import ProjectCard from "./ProjectCard";
import restaurantImg from "../../assets/reservation.png";
import chatImg from "../../assets/chatimg.png"
import foodorder from "../../assets/foodorder.png"



const Projects = () => {
  return (
    <div id="projects" className="p-10 md:p-24 text-white">
      <h1 className="text-2xl md:text-4xl font-bold">
        Projects
      </h1>

      <div className="py-12 px-8 flex flex-row gap-6 justify-center">

        <ProjectCard
          title="Chat Application"
          main="Built a real-time chat application with private messaging, JWT authentication, and a modern UI using DaisyUI. Integrated Socket.io for instant communication and Cloudinary for image sharing."
          imgSrc={chatImg}
          demoLink="https://chat-application-t2gf.vercel.app/"
          sourceLink="https://github.com/Revati7058/Chat-Application"
        
        
        />
        <ProjectCard
          title="Restaurant Reservation"
          main="Designed a stylish restaurant reservation page with an intuitive form for booking. The UI features elegant styling, high-quality images, and smooth interactions to enhance the user experience."
          imgSrc={restaurantImg}
          demoLink="https://restaurant-reservation-ukef.vercel.app"
          sourceLink="https://github.com/Revati7058/Restaurant-Reservation"
          
                
                
          
        />

        {/* <ProjectCard
          title="Food Clone"
          main="Food delivery clone built using React and Tailwind CSS hjdjkw jkheekj jkhuigy tyeyiej jh."
        /> */}

        <ProjectCard
          title="Food Ordering"
          main="A responsive full-stack food ordering web application that allows users to browse menus, add items to cart, and place orders seamlessly with secure backend integration."
          imgSrc={foodorder}
          demoLink="https://revati7058.github.io/FoodOredringApp/"
          sourceLink="https://github.com/Revati7058/FoodOredringApp"
                
        />

      </div>
    </div>
  );
};

export default Projects;




