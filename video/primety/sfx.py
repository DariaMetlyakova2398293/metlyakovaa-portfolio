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
for t in (.1, 3.55, 30.15, 39.75, 46.9, 65.7): add(max(0, S(t) - 3), swish(.35), .12)
add(S(4.05), swish(.55, 900, 7000), .17)                                        # calendar leaf
n = int(SR * 2.3); u = np.linspace(0, 1, n); add(S(6.9), np.sin(2 * np.pi * np.cumsum(180 + 420 * u ** 2.5) / SR) * np.sin(np.pi * u) ** .5, .035)
add(S(9.24), pop(520), .14)
for i in range(5): add(S(12.4 + i * .44), pop(900), .05)
add(S(14.6), bell(523.25), .10)
for i in range(12): add(S(20.24 + i * .1), pop(330 + 28 * i), .13)               # grapes
add(S(23.7), noise(1.5, 300, 2600) * np.sin(np.pi * np.linspace(0, 1, 72000)) ** 2, .05)
add(S(26.05), swish(.5, 200, 1500), .14); add(S(26.4), swish(.7, 300, 2500), .10)
for i in range(7): add(S(27.2 + i * .15), pop(240 - 14 * i), .16)                # drinking
for i in range(9): add(S(36.35 + i * .09), bell(1700 + 130 * (i % 4)), .018)     # coins
for i in range(5): add(S(39.8 + i * .33), pop(360 + 45 * i), .13)
for i in range(5): add(S(47.1 + i * .15), pop(440 + 40 * i), .10)
add(S(51.56), pop(150), .30); add(S(58.0), pen(.25), .10); add(S(60.72), pop(480), .12)
for i in range(4): add(S(66.25 + i * .1), pop(700), .06)
add(S(67.6), swish(.9, 400, 3000), .08); add(S(68.5), bell(1046.5), .05); add(S(69.5), swish(.5), .16)
add(S(71.9), pen(.6), .07); add(S(74.3), swish(.6), .13)
for t in (77.5, 78.34): add(S(t), pop(260), .22)
add(S(81.2), pen(.28), .14)
for k, f0 in enumerate((1046.5, 1318.5, 1568)): add(S(81.35) + k * 2, bell(f0), .05)
add(S(82.5), swish(.5, 300, 3000), .10)
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2')
with wave.open(str(pathlib.Path(__file__).parent / 'public/sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
