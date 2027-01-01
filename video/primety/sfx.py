# Synthesises the quiet swish/pen/pop effects into public/sfx.wav.
import wave, pathlib
import numpy as np
SR, FPS, DUR = 48000, 30, 2498 / 30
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
S = lambda t: round(t * 30)
for t in (.38, 3.66, 7.74, 12, 20.1, 26.38, 30.15, 34.05, 45.95, 50.55, 61.2, 66.12, 70.62, 79.96): add(S(t) - 4, swish(.35), .13)
for t in (5.82, 36.42, 36.86, 57.14, 71.86, 72.86, 77.14, 78.06, 80, 80.5): add(S(t), pop(330), .14)
for t in (9.4, 67.7, 77.5, 78.4, 81.24, 82.7): add(S(t), pen(.45), .07)
for i in range(6): add(S(39.8 + i * .33), pop(360 + 45 * i), .15)
add(S(22.95 + .75), noise(1.5, 300, 2600) * np.sin(np.pi * np.linspace(0, 1, 72000)) ** 2, .05)
add(S(69.5), swish(.5), .16)
for i in range(5): add(S(12.4 + i * .44), pop(900), .05)
add(S(14.6), bell(523.25), .10)
for k, f0 in enumerate((1046.5, 1318.5, 1568)): add(S(81.3) + k * 3, bell(f0), .06)
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2')
with wave.open(str(pathlib.Path(__file__).parent / 'public/sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
