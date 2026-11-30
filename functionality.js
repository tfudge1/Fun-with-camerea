
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const snapButton = document.getElementById('snap');
    const context = canvas.getContext('2d');
    // const canvas_width = 640;

    //Request camera access
    async function startCamera() {

        // console.log(window.document);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: false 
        });
        document.getElementById('video').srcObject = stream;
      } catch (err) {
        console.error("Error accessing the camera:", err);
      }
    }
    //End Request camera

    //Get mouse position
    // async function getMouse(){
    video.addEventListener('click', (event) => {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        console.log("context: " + context);
        // offsetX
        // clientX
        
        const x = event.clientX;
        const y = event.clientY;

        var color = context.getImageData(x, y, 1, 1);
        // console.log(color);

        var data = color.data;

        var rgbColor = `rgb(${data[0]} ${data[1]} ${data[2]} / ${data[3] / 255})`;
        console.log(rgbColor);
        document.body.style.setProperty('background-color', rgbColor, 'important');
        context.clearRect(0,0,1000,1000);
        // 

        try{
            document.body.removeChild(document.getElementById("color_info"));
        }catch(e){}
        const color_info = document.createElement('p');
        console.log(color_info);
        color_info.textContent = rgbColor;
        color_info.id = "color_info";
        document.body.insertBefore(color_info, document.getElementById("canvas"));
    console.log(`X: ${x}, Y: ${y}`);
    });

    //Capture a still frame onto the canvas
    //preview btn click
    snapButton.addEventListener('click', () => {
        //removes download btn if already exists
        try{
            document.body.removeChild(document.getElementById("download_btn"));
        }catch(e){}
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        //save img data
        const imageDataURL = canvas.toDataURL('image/jpeg', .7);
        //create download btn
        const button = document.createElement("button");
        button.textContent = "download image";
        button.type = "button";
        button.id = "download_btn";

        //addEventListener to download btn
        button.addEventListener("click", () => {
            //download file
            const link = document.createElement('a');
                link.href = imageDataURL;
                link.download = 'img.jpg';
                document.getElementById("download_btn").appendChild(link);
                link.click();
                document.body.removeChild(button);
        });

        document.body.appendChild(button);
    });
    //End capture still frame

    startCamera();