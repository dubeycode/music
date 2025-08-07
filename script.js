// console.log('lets write javascript');

// async function main(){
//     let a=await fetch("http://127.0.0.1:3000/songs")
//     let response=await a.text();
//     console.log(response)
// }

// main()

async function main() {
  let response = await fetch("songs.json");
  let songs = await response.json();

  songs.forEach((song) => {
    let audio = document.createElement("audio");
    audio.src = song;
    audio.controls = true;
    document.body.appendChild(audio);
  });
}

main();
