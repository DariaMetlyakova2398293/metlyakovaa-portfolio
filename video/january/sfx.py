# Synthesises the quiet paper/pen/pop effects into public/sfx.wav.
import wave, pathlib
import numpy as np
SR, FPS, DUR = 48000, 30, 525 / 30
rng = np.random.default_rng(1)
out = np.zeros(int(SR * DUR))
def add(frame, sig, gain):
    i = int(frame / FPS * SR); sig = sig[:len(out) - i]; out[i:i + len(sig)] += sig * gain
def noise(sec, lo, hi):
    n = int(SR * sec); s = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    s[(f < lo) | (f > hi)] = 0; x = np.fft.irfft(s, n); return x / np.abs(x).max()
def swish(sec, lo=500, hi=5000):
    x = noise(sec, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def pen(sec):
    x = noise(sec, 1800, 7000); t = np.arange(len(x)) / SR
    return x * np.sin(np.pi * np.linspace(0, 1, len(x))) * (.65 + .35 * np.sin(2 * np.pi * 19 * t))
def pop(f0=420):
    t = np.arange(int(SR * .13)) / SR
    return np.sin(2 * np.pi * (f0 * t + 900 * t ** 2)) * np.exp(-t * 38) * np.minimum(1, t * 900)
def bell(f0):
    t = np.arange(int(SR * 1.6)) / SR
    return sum(a * np.sin(2 * np.pi * f0 * m * t) * np.exp(-t * d) for m, a, d in ((1, .6, 3), (2, .25, 5), (3.01, .12, 8))) * np.minimum(1, t * 400)
add(20, swish(.5), .22); add(38, pen(.5), .12)
for i in range(4):
    add(75 + 32 + i * 46, pen(.3), .14); add(75 + 43 + i * 46, pop(380 + 50 * i), .32)
add(298, swish(.35), .18)
for i in range(3): add(300 + 9 + i * 28, swish(.35, 400, 3500), .24); add(300 + 18 + i * 28, pop(300), .18)
add(403, swish(.35), .18); add(405 + 20, pen(.45), .12)
for k, f0 in enumerate((1046.5, 1318.5, 1568)): add(405 + 46 + k * 3, bell(f0), .16)
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2')
with wave.open(str(pathlib.Path(__file__).parent / 'public/sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
