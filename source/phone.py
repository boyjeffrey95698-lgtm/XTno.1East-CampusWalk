"""Optional viewer. Only a randomly named HTML resource is served, on a private IPv4 address."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from ipaddress import IPv4Address, IPv4Network
from pathlib import Path
import secrets
import socket

private = [IPv4Network(s) for s in ('10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16')]

def viewer(address, page):
    resource = '/' + secrets.token_urlsafe(12)
    class Page(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass
        def do_GET(self):
            if self.path != resource:
                return self.send_error(404)
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(page)))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Referrer-Policy', 'no-referrer')
            self.end_headers()
            self.wfile.write(page)
    return ThreadingHTTPServer((address,0), Page),resource

if __name__=='__main__':
    addresses = list(dict.fromkeys(a for a in socket.gethostbyname_ex(socket.gethostname())[2]
                                   if any(IPv4Address(a) in n for n in private)))
    if not addresses:
        raise SystemExit('未找到局域网 IPv4 地址。请确认电脑和手机已连接同一 Wi-Fi。')
    address=addresses[0]
    if len(addresses)>1:
        for i,a in enumerate(addresses,1):print(i,a)
        index=input('请选择与手机同一网络的地址序号，回车默认第一个 ')
        if index:
            if not index.isdigit() or not 1<=int(index)<=len(addresses):raise SystemExit('序号无效')
            address=addresses[int(index)-1]
    html = (Path(__file__).resolve().parents[1]/'XTno.1East-CampusWalk.html').read_bytes()
    server,resource=viewer(address,html)
    with server:
        print('请在同一局域网的手机浏览器里输入以下临时地址')
        print('http://'+address+':'+str(server.server_port)+resource,flush=True)
        print('知道此地址且能连接本机的设备可以打开漫游网页。关闭本窗口即停止。')
        try:server.serve_forever()
        except KeyboardInterrupt:pass
