import { Pair } from "zeromq";

const PORT = 5555;
const MESSAGE_COUNT = 5;

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function peer1(): Promise<void> {
  const socket = new Pair();

  try {
    await socket.connect(`tcp://localhost:${PORT}`);
    console.log("Peer1: connected to tcp://localhost:%d", PORT);
  } catch (err) {
    console.error("Peer1: failed to connect:", err);
    return;
  }

  const recvTask = (async () => {
    for (let i = 0; i < MESSAGE_COUNT; i++) {
      try {
        const [msg] = await socket.receive();
        const text = new TextDecoder().decode(msg);
        console.log("Peer1: received => %s", text);
      } catch (err) {
        console.error("Peer1: receive error:", err);
        break;
      }
    }
  })();

  for (let i = 0; i < MESSAGE_COUNT; i++) {
    const msg = `Hello from Peer1 #${i + 1}`;
    try {
      await socket.send(msg);
      console.log("Peer1: sent => %s", msg);
    } catch (err) {
      console.error("Peer1: send error:", err);
      break;
    }
    await sleep(100);
  }

  await recvTask;
  await socket.close();
}

async function peer2(): Promise<void> {
  const socket = new Pair();

  try {
    await socket.bind(`tcp://*:${PORT}`);
    console.log("Peer2: listening on tcp://*:%d", PORT);
  } catch (err) {
    console.error("Peer2: failed to bind:", err);
    return;
  }

  await sleep(50);

  const recvTask = (async () => {
    for (let i = 0; i < MESSAGE_COUNT; i++) {
      try {
        const [msg] = await socket.receive();
        const text = new TextDecoder().decode(msg);
        console.log("Peer2: received => %s", text);
      } catch (err) {
        console.error("Peer2: receive error:", err);
        break;
      }
    }
  })();

  for (let i = 0; i < MESSAGE_COUNT; i++) {
    const msg = `Hello from Peer2 #${i + 1}`;
    try {
      await socket.send(msg);
      console.log("Peer2: sent => %s", msg);
    } catch (err) {
      console.error("Peer2: send error:", err);
      break;
    }
    await sleep(100);
  }

  await recvTask;
  await socket.close();
}

console.log("Starting ZeroMQ PAIR socket communication...\n");

const [p1, p2] = await Promise.all([peer1(), peer2()]);

console.log("\nCommunication completed.");