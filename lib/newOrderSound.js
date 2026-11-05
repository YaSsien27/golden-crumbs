// A short "ding" for new orders, made in the browser (no sound file needed).
// Browsers only allow sound after you've clicked somewhere on the page.
export function playNewOrderSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContextClass();
    const tone = context.createOscillator();
    const volume = context.createGain();

    tone.frequency.value = 880;
    volume.gain.setValueAtTime(0.2, context.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.6);

    tone.connect(volume).connect(context.destination);
    tone.onended = () => context.close();
    tone.start();
    tone.stop(context.currentTime + 0.6);
  } catch {
    // Sound isn't available; the new order is still highlighted.
  }
}
