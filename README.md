# Website for Umbra-L

Casa Techno Music Unity.

We are a group that produce techno parties. Based in Spain.

## LICENSE

The source code is source available but NOT OPEN SOURCE.
Under the PolyForm Strict License 1.0.0.

The media used in the site is owned by either Umbra-L or the photographers or
artists that made it. The logo is owned by Umbra-L, you have the rights to see
them but not to use them unless permitted directly by Umbra-L or the artist
involved.

## How to contribute

Make sure to have the pre-commit enabled on your end by copying it to your
`.git/hooks/pre-commit` manually or by running
```sh
cp pre-commit .git/hooks/pre-commit
```

Although the site is a static page, the javascript code of it makes it an SPA.
For that to work you need to be accessing the files under HTTP and not under
`file:` (by opening it directly in your browser).

You can use whatever local server you want to serve the files via HTTP. I use
python because it's a one-liner that don't require any dependencies.
```sh
python3 -m http.server 8080 --bind 0.0.0.0
```

## TODO
- [x] Fix flex/grid for instagram posts on photos on desktop
- [x] Add DJ sets from DJs that has shared their sets
- [x] Add black shadow on IG icon at the nav bar just like the page names
- [x] Make the navbar (and the hamburger) fixed at the top
- [x] Change the navbar hamburger bg to a dark color.
- [x] Fix instagram posts to be darkmode styled (not allowed by IG, solution
would be to do a custom instagram with API, TBD in the future maybe).
- [x] Figure out how to show some preview on social media (like when you share
the link on discord, telegram, whatsapp, instagram)
    - Metadata added, hopefully it will work
- [ ] Ask for feedback and think about how to do the About page
    - My idea is to list every producer, DJ, photographer, etc that is involved
    and want to be listed, need to ask for permission from each, TBD after bday.
