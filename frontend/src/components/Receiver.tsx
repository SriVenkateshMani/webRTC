export function Receiver(){
    
    useEffect(() => {
        const socket = new WebSocket("ws://localhost:8080");
        const pc = new RTCPeerConnection();

        socket.onopen = () =>{
            socket.send(JSON.stringify({
                type: "receiver"
            }))
        }

        socket.onmessage = async (event) =>{
            const message = JSON.parse(event.data);
            if(message.type === "createOffer"){
                // create an answer

                await pc.setRemoteDescription(message.sdp);
                const answer = await pc.createAnswer();
                await pc.setLocalDescription(answer);
                socket.send(JSON.stringify({
                    type: "createAnswer",
                    sdp: answer
                }))
            }
        }
    }, [])

    return(
        <div>
            receive
        </div>
    )
}