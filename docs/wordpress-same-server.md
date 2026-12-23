# The new website and WordPress on one server

`signiance.com` stays one address on one server. Apache decides who answers:

| Address | Answered by |
| --- | --- |
| `/wp-admin`, `/wp-login.php`, `/wp-json`, `/wp-content`, `/wp-includes` | WordPress, as today |
| Everything else | The new website (Node, port 3000, reachable only from the server itself) |

Do steps 1 to 4 at any time: visitors see no change. Step 5 is the switch, and step 6 undoes it.
The Apache part has not been run on the live server yet, so follow the order and keep the test in step 4.

The commands are for Amazon Linux. Names in capitals are yours to fill in.

## 1. Before anything else

- Take a **snapshot of the server's disk** (EC2 → Volumes → Create snapshot).
- Check the room: `free -h`, `df -h /`. The build needs about 2 GB of free memory. With less, build on another
  Linux machine with the same Node version and copy the whole folder over, or use a larger instance.
- Check Node: `node -v` must be 22.12 or newer.

## 2. Put the website on the server

```bash
sudo mkdir -p /opt/signiance && sudo chown "$USER" /opt/signiance
git clone https://github.com/adnan-signiance/Signiance-Website.git /opt/signiance
cd /opt/signiance
git switch BRANCH_TO_DEPLOY
cp .env.example .env.production.local
nano .env.production.local
```

In that file set `WORDPRESS_URL=https://signiance.com`, `NEXT_PUBLIC_SITE_URL=https://signiance.com` (without www), `NEXT_PUBLIC_CONTACT_ENDPOINT`
and the `SANITY_` values (case studies still come from there). Then:

```bash
npm ci
npm run build
```

The build takes a few minutes and reads every post from WordPress. It must finish without an error (`echo $?` says `0`).

## 3. Keep it running

Create `/etc/systemd/system/signiance.service`:

```ini
[Unit]
Description=Signiance website
After=network-online.target
Wants=network-online.target

[Service]
WorkingDirectory=/opt/signiance
ExecStart=/usr/bin/node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3000
Environment=NODE_ENV=production
User=YOUR_LINUX_USER
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

`which node` shows the path if it is not `/usr/bin/node`.

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now signiance
curl -I http://127.0.0.1:3000/blog
```

The last command must say `200`.

## 4. Try it privately

From your own computer:

```bash
ssh -L 8080:127.0.0.1:3000 YOUR_LINUX_USER@signiance.com
```

Open `http://localhost:8080`. This is the new site on the real server, and only you can see it. Check the home
page, the blog, a few posts and their pictures.

## 5. Switch

Apache needs `mod_proxy` and `mod_proxy_http`: `httpd -M | grep proxy` must list both.

Find the HTTPS block: `grep -rn "VirtualHost.*443" /etc/httpd/conf /etc/httpd/conf.d`. Copy that file somewhere
safe, then add this inside the `<VirtualHost *:443>` block for signiance.com. Leave everything already there,
`DocumentRoot` included:

```apache
ProxyRequests Off
ProxyPreserveHost On
RequestHeader set X-Forwarded-Proto "https"

# WordPress keeps these. The "!" lines must stay above the last one.
ProxyPassMatch ^/wp-(admin|includes|content|json)(/|$) !
ProxyPassMatch ^/(index|wp-login|wp-cron|xmlrpc|wp-comments-post)\.php$ !

# Files Apache may need for renewing the certificate.
ProxyPass /.well-known !

# Everything else is the new website.
ProxyPass        / http://127.0.0.1:3000/
ProxyPassReverse / http://127.0.0.1:3000/
```

`index.php` is in the list on purpose: WordPress sends `/wp-json` through it.

On a server with SELinux on, allow Apache to reach the website first:
`sudo setsebool -P httpd_can_network_connect 1`.

```bash
sudo apachectl configtest && sudo systemctl reload httpd
```

Then check, in this order:

1. `https://signiance.com/wp-json/wp/v2/posts?per_page=1` shows text, not a "page not found".
2. `https://signiance.com/wp-admin` lets you log in.
3. `https://signiance.com/` and `/blog` show the new website, with pictures.
4. An old post address, `https://signiance.com/POST-NAME/`, ends up on `/blog/POST-NAME`.
5. `https://www.signiance.com` still forwards to `https://signiance.com`.
6. Publish a small change to one post. It shows on the new site within about ten minutes.

## 6. Undo

Put back the copy of the Apache file and run `sudo systemctl reload httpd`. The old site is back at once;
nothing in WordPress was changed.

## Afterwards

- **Updating the website:** `cd /opt/signiance && git pull && npm ci && npm run build && sudo systemctl restart signiance`.
- **Writing:** nothing changes in WordPress. Its **Preview** button and Elementor's page editor open pages on
  the public address, so they stop working after the switch; the normal post editor is not affected.
- **Do not change** the WordPress address, permalinks or theme, and do not remove WordPress: the blog reads from it.
- **Logs:** `journalctl -u signiance -n 100`. Lines starting with `[cms]` name any post that was skipped.
