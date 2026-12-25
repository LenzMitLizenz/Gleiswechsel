cd /home/claude/v4; n=$1; I=$(ffmpeg -nostats -i ${n}_mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(round(-15.0-($I),2))")
ffmpeg -v error -y -i ${n}_v.mp4 -i ${n}_mix.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.8:level=0" -c:a aac -b:a 192k -ar 44100 -shortest ${n}_raw.mp4
python3 /home/claude/gwrepo/tools/motion/logo_ende/logo_ende.py ${n}_raw.mp4 out/$2_logo.mp4
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of csv=p=0 out/$2_logo.mp4 | tr '\n' ' '; ffmpeg -nostats -i out/$2_logo.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 | tr -s ' ' | tr '\n' ' '; echo $G
