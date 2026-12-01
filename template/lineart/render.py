import sys,subprocess
from playwright.sync_api import sync_playwright
# HQ: render at 2x (2160x2160) as PNG, downscale with lanczos, high bitrate x264
FPS=30;a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=br.new_page(viewport={'width':1080,'height':1080},device_scale_factor=2)
    pg.goto('file:///home/claude/PROJETO/page.html');pg.wait_for_timeout(500)
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','png','-i','-','-vf','scale=1080:1080:flags=lanczos','-c:v','libx264','-crf','12','-preset','slow','-tune','animation','-profile:v','high','-pix_fmt','yuv420p','-r',str(FPS),out],stdin=subprocess.PIPE)
    for f in range(a,b):
        pg.evaluate(f'render({f/FPS})');ff.stdin.write(pg.screenshot(type='png'))
    ff.stdin.close();ff.wait();br.close()
print('ok',out)
