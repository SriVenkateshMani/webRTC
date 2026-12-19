import { useEffect, useState } from "react";

export function Sender() {

    const [socket, setSocket] = useState<WebSocket | null>(null);

    useEffect(() => {
        const socket = new WebSocket("ws://localhost:8080");

        socket.onopen = () => {
            setSocket(socket)
            socket.send(JSON.stringify({
                type: "sender"
            }));
        };

    }, []);

    async function startSendingVideo(){
        console.log("Button clicked");
        if(!socket){
            console.log("Socket not connected");
            return
        }
        //create an offer
        const pc = new RTCPeerConnection();
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket?.send(JSON.stringify({
            type: "createOffer",
            sdp: offer
        }))

        socket.onmessage = async (event) =>{
            const message = JSON.parse(event.data);
            if(message.type === "createAnswer"){
                await pc.setRemoteDescription(message.sdp) 
            }
        }
    }

    return (
        <div>
            <button onClick = {startSendingVideo}>
                Send Video
            </button>
        </div>
    );
}