//my first js lesson
console.log("Hello");
console.log("Am Dennis Welcome");
//alert
window.alert('Hi');
window.alert('Am Dennis Welcome');

document.getElementById("myH1").textContent=
`Hello! This is Dennis welcome to my Portfolio`;
document.getElementById("myP").textContent=
`I am Dennis Dennoh, an aspiring web designer and tech enthusiast from Kenya. 
        I’m passionate about creating modern, user-friendly websites and currently building a 
        free online learning platform to help others learn web design using HTML, CSS, and JavaScript. 
        I enjoy exploring technology, design, and digital creativity — from coding interactive pages
         to editing videos for educational and motivational content on platforms like TikTok.
         Also I programm as already am done with C programming and Python.
         My goal is to inspire and teach others through technology and creative learning.`;

new TypeIt("#typing", {
  strings: ["I Dennis Kilonzo am passionate on I would like to be A pro in Web design so that i can be designing a very clear amd modern websites for institutions including Schools, Companies, Business Organizations , Online websitesfor learning even very simple portfolios to people."],
  speed: 50,
  loop: true,
}).go();