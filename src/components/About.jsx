import React from "react";

function About() {
  return (
    <div className="p-30 flexy justify-center  m-auto text-white  w-[600px]">
      <p className="text-2xl">
        <span className="text-green-500 mr-2.5">-</span>About Me
      </p>
      <p className="text-4xl mt-8 mb-8">
        Who is <span className="italic text-green-500 ">Bishesh?</span>
      </p>
      <p className="m-auto text-justify">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore at
        id et obcaecati quidem. Qui animi facilis in harum accusantium quis
        temporibus nihil delectus consequatur, iste repellendus voluptates
        asperiores quisquam!
      </p>

      <button className="bg-green-500 rounded-4xl h-12 w-36 mt-6 text-center text-black flex justify-center items-center">
        Download my CV
      </button>
    </div>
  );
}

export default About;
