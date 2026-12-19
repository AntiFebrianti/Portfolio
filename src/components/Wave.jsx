// Judul yang hurufnya melompat bergelombang saat disentuh kursor.
// Dipecah per kata supaya judul panjang tetap bisa turun baris.
function Wave({ text }) {
  let n = 0;
  return (
    <span className="wave-text" aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="wave-word">
            {word.split("").map((ch, ci) => (
              <span key={ci} style={{ "--i": n++ }}>{ch}</span>
            ))}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

export default Wave;
