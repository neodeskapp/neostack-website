// Every sentence of the site, in each language. Both languages have the same keys; the
// build stops when they differ. A value may hold HTML: write & as &amp; in it.

/** Who runs the site: the imprint and the privacy page name them */
export const COMPANY = {
	name: 'Rath & Blume GbR',
	street: 'Weingärten 22',
	city: '31134 Hildesheim',
	email: 'info@neostack.systems',
	security: 'security@neode.sk'
};

/** Addresses outside this site */
export const LINKS = {
	github: 'https://github.com/neodeskapp',
	neodesk: 'https://neode.sk',
	neodeskDocs: 'https://docs.neode.sk',
	neodeskSupport: 'https://neode.sk/support/',
	neodeskSecurity: 'https://neode.sk/security/',
	neopbx: 'https://neopbx.org',
	neopbxRepo: 'https://github.com/neodeskapp/neopbx',
	neopbxIssues: 'https://github.com/neodeskapp/neopbx/issues',
	bulwark: 'https://bulwarkmail.org',
	bulwarkDemo: 'https://demo.bulwarkmail.org',
	bulwarkAbout: 'https://bulwarkmail.org/about',
	bulwarkRepo: 'https://github.com/bulwarkmail',
	bulwarkSecurity: 'https://github.com/bulwarkmail/webmail/security/policy',
	bulwarkLicensing: 'https://license.bulwarkmail.org',
	bulwarkBrand: 'https://bulwarkmail.org/brand',
	securityPolicy: 'https://github.com/neodeskapp/.github/blob/main/SECURITY.md',
	branding: 'https://github.com/neodeskapp/branding'
};

const a = (href, text) => `<a href="${href}">${text}</a>`;
const mail = (address) => `<a href="mailto:${address}">${address}</a>`;

export const TEXT = {
	en: {
		name: 'English',
		skip: 'Skip to the content',
		menu: 'Menu',
		nav: { products: 'Products', support: 'Support', company: 'Company', github: 'GitHub' },
		footer: {
			about: 'NeoStack makes NeoDesk, NeoPBX and Bulwark: open source software that runs on your own server.',
			made: 'Made in the EU.',
			products: 'Products',
			company: 'Company',
			legal: 'Legal',
			support: 'Support and licences',
			about_page: 'Company',
			logos: 'Logos',
			imprint: 'Imprint',
			privacy: 'Privacy of this website'
		},
		home: {
			title: 'NeoStack: open source software you run yourself',
			description: 'NeoStack makes NeoDesk, NeoPBX and Bulwark: open source remote desktop, phone system and webmail that run on your own server.',
			h1: 'Software you <span class="blue">run yourself</span>',
			lead: 'NeoStack makes open source software for remote support, phone calls and mail. It runs on your own server.',
			toProducts: 'See the products',
			toSupport: 'Support and licences',
			pileAlt: {
				bulwark: 'The Bulwark webmail with a folder list, the inbox and an open message',
				neopbx: 'The NeoPBX console with the list of extensions',
				neodesk: 'The NeoDesk console with the list of devices'
			},
			neodesk: {
				h2: 'Your own <span class="blue">remote desktop</span> server',
				lead: 'NeoDesk is a RustDesk-compatible server written in Go, with a web console for the devices you look after.',
				facts: [
					['One binary', 'it does the work of RustDesk’s hbbs and hbbr and serves the console.'],
					['Your clients', 'the stock RustDesk client connects, and NeoDesk has apps of its own.'],
					['Free', 'there is no paid version, and every feature is in the release everyone gets.']
				],
				site: 'Go to neode.sk',
				more: 'Read the docs',
				alt: 'The NeoDesk console: folders and groups on the left, the devices with platform, last contact and status on the right'
			},
			neopbx: {
				h2: 'A <span class="lime">phone system</span> you run yourself',
				lead: 'NeoPBX is a Go server with a web console on top of Asterisk. It is planned so that everything can be done through the API, the command line and the console.',
				facts: [
					['In development', 'there is no release yet. You can try a development build from GitHub.'],
					['On Asterisk', 'NeoPBX ships its own Asterisk build and decides what happens to every call.'],
					['German and English first', 'prompts in both languages, the German number plan and German provider templates.']
				],
				site: 'Follow on GitHub',
				more: 'Go to neopbx.org',
				alt: 'The NeoPBX console: extensions with number, name, department, caller ID and status'
			},
			bulwark: {
				h2: '<span class="bw">Webmail</span> for Stalwart Mail Server',
				lead: 'Bulwark puts mail, calendar, contacts and files in one browser client that talks JMAP to your own server.',
				facts: [
					['Four apps', 'mail, calendar, contacts and files, with one search across all of them.'],
					['For organisations', 'single sign-on, and policies per domain or group.'],
					['More than 30 languages', 'among them Arabic, Hebrew and Persian, written right to left.']
				],
				site: 'Go to bulwarkmail.org',
				more: 'Try the demo',
				alt: 'The Bulwark webmail: accounts and folders on the left, the inbox in the middle and an open message with two attachments on the right'
			},
			shared: {
				h2: 'What all three <span class="teal">share</span>',
				rows: [
					['Open source', 'Each product is published under the AGPL-3.0 and developed in public on GitHub.'],
					['Your server', 'They run on your own machine or with a host you pick, and your data stays there.'],
					['Your sign-in', 'Each one can sign people in through the OpenID Connect provider you already use.'],
					['Made in the EU', 'Written and maintained in the EU. The servers we run ourselves are in Germany.']
				]
			},
			support: {
				h2: 'Support and <span class="blue">licences</span>',
				lead: 'The software is free. You can pay for our help with it.',
				body: 'Questions and bugs are answered in public for nothing. Paid support and help with a setup are available on request.',
				link: 'What you can get'
			}
		},
		support: {
			title: 'Support and licences - NeoStack',
			description: 'Where to get help with NeoDesk, NeoPBX and Bulwark, what paid support there is, and how licence keys work.',
			h1: 'Support and licences',
			lead: 'NeoDesk, NeoPBX and Bulwark are free software. This page says where to get help and what you can pay for.',
			main: [
				['free', 'Free help', [
					'<p>Questions and bugs are answered in public, where the next person with the same question finds the answer.</p>',
					`<ul><li>NeoDesk: ${a(LINKS.neodeskSupport, 'Support on neode.sk')} names the Discord server and the discussions on GitHub.</li>` +
						`<li>NeoPBX: ${a(LINKS.neopbxIssues, 'the issues on GitHub')}. It is in development and has no release yet.</li>` +
						`<li>Bulwark: ${a(LINKS.bulwarkAbout, 'About and contact on bulwarkmail.org')} says which channel fits which question.</li></ul>`
				]],
				['paid', 'Paid support', [
					`<p>Paid support and help with a setup are available on request for all three products. Write to ${mail(COMPANY.email)} and say which product you run and what you need.</p>`,
					`<p>Bulwark has support subscriptions of its own. They are sold at ${a(LINKS.bulwarkLicensing, 'Bulwark Licensing')}, where customers also find their licences, invoices and support requests.</p>`
				]],
				['keys', 'Licence keys', [
					'<p>All of the code of NeoDesk and NeoPBX is public under the AGPL-3.0. That includes enterprise features: features a server switches on only with a licence key. There is no second edition with closed code.</p>',
					`<p>No key for NeoDesk or NeoPBX is on sale yet. To hear when that changes, write to ${mail(COMPANY.email)}.</p>`,
					'<p>A Bulwark licence never switches a feature off. It records what you bought and for how many users, and it pays for the work on Bulwark.</p>'
				]],
				['security', 'Security problems', [
					`<p>Please don’t report a vulnerability in public. ${a('{{company}}#security', 'Company')} says where each product takes private reports.</p>`
				]]
			]
		},
		company: {
			title: 'Company - NeoStack',
			description: 'Who is behind NeoStack, NeoDesk, NeoPBX and Bulwark, how to reach us, and where the code and the logos are.',
			h1: 'Company',
			lead: 'NeoStack is the name NeoDesk, NeoPBX and Bulwark share.',
			main: [
				['who', 'Who we are', [
					'<p>NeoStack is run by Rath &amp; Blume GbR in Hildesheim, Germany. We write open source software that organisations run on their own servers.</p>',
					`<p>The address is in the ${a('{{imprint}}', 'imprint')}.</p>`
				]],
				['contact', 'Contact', [
					`<p>Email: ${mail(COMPANY.email)}</p>`,
					`<p>For a question about one product, its own channels are faster. ${a('{{support}}', 'Support and licences')} lists them.</p>`
				]],
				['security', 'Security', [
					'<p>Report a vulnerability in private, never in a public issue.</p>',
					`<ul><li>NeoDesk and NeoPBX: ${mail(COMPANY.security)}. The ${a(LINKS.securityPolicy, 'security policy')} says what to include and what happens next.</li>` +
						`<li>Bulwark: a private report on GitHub, as its ${a(LINKS.bulwarkSecurity, 'security policy')} describes.</li></ul>`
				]],
				['code', 'Code', [
					`<p>NeoDesk and NeoPBX are developed at ${a(LINKS.github, 'github.com/neodeskapp')}, Bulwark at ${a(LINKS.bulwarkRepo, 'github.com/bulwarkmail')}. Each repository holds its licence, the AGPL-3.0.</p>`
				]],
				['logos', 'Logos', [
					`<p>The logos of NeoStack, NeoDesk and NeoPBX and the rules for using them are at ${a(LINKS.branding, 'github.com/neodeskapp/branding')}. Bulwark’s are at ${a(LINKS.bulwarkBrand, 'bulwarkmail.org/brand')}.</p>`
				]]
			]
		},
		imprint: {
			title: 'Imprint - NeoStack',
			description: 'Who runs neostack.systems: Rath & Blume GbR in Hildesheim, Germany, with the address and how to reach us.',
			h1: 'Imprint',
			lead: 'Who runs neostack.systems.',
			main: [
				['provider', 'Provider', ['{{address:Germany}}']],
				['contact', 'Contact', [
					`<p>Email: ${mail(COMPANY.email)}</p>`,
					`<p>Security problems: see ${a('{{company}}#security', 'Company')}.</p>`
				]],
				['more', 'See also', [`<p>${a('{{privacy}}', 'Privacy of this website')} says what neostack.systems records about a visit.</p>`]]
			]
		},
		privacy: {
			title: 'Privacy of this website - NeoStack',
			description: 'What neostack.systems records about a visit: the web server’s log and nothing else. No cookies, no statistics.',
			h1: 'Privacy of this website',
			lead: 'What neostack.systems records about a visit. Each product’s own site and docs say what that product keeps and contacts.',
			main: [
				['who', 'Who is responsible', ['{{address:Germany}}', `<p>Email: ${mail(COMPANY.email)}</p>`]],
				['nothing', 'No cookies, no statistics', [
					'<p>This site sets no cookies, stores nothing in your browser and doesn’t count its visits. Fonts, styles and images come from this site itself, and it runs no scripts.</p>'
				]],
				['log', 'The web server’s log', [
					'<p>The web server logs every request with the visitor’s IP address, like most web servers, and deletes these logs after 90 days. Copies in our encrypted nightly backup are kept for up to four months.</p>'
				]],
				['basis', 'Why we may do this', [
					'<p>We keep the log to run the site and keep it safe. The legal basis is our legitimate interest, Article 6(1)(f) of the GDPR.</p>'
				]],
				['elsewhere', 'Links', [
					'<p>The product sites, GitHub and the other sites this one links to are separate services. When you follow such a link, that service receives your request and its own privacy terms apply.</p>'
				]],
				['email', 'When you write to us', ['<p>We use your address and what you write to answer you.</p>']],
				['rights', 'Your rights', [
					`<p>Under the GDPR you can ask us what we store about you, and to correct, delete or restrict it, and you can object to its use. Write to ${mail(COMPANY.email)}. You can also complain to a data protection authority.</p>`
				]]
			]
		},
		notFound: {
			title: 'Page not found - NeoStack',
			description: 'This address has no page on neostack.systems.',
			h1: 'Page not found',
			lead: 'This address has no page.',
			home: 'To the home page'
		}
	},

	de: {
		name: 'Deutsch',
		skip: 'Zum Inhalt springen',
		menu: 'Menü',
		nav: { products: 'Produkte', support: 'Support', company: 'Unternehmen', github: 'GitHub' },
		footer: {
			about: 'NeoStack entwickelt NeoDesk, NeoPBX und Bulwark: Open-Source-Software, die auf deinem eigenen Server läuft.',
			made: 'Made in the EU.',
			products: 'Produkte',
			company: 'Unternehmen',
			legal: 'Rechtliches',
			support: 'Support und Lizenzen',
			about_page: 'Unternehmen',
			logos: 'Logos',
			imprint: 'Impressum',
			privacy: 'Datenschutz dieser Website'
		},
		home: {
			title: 'NeoStack: Open-Source-Software, die du selbst betreibst',
			description: 'NeoStack entwickelt NeoDesk, NeoPBX und Bulwark: Remote-Desktop, Telefonanlage und Webmail als Open Source, auf deinem eigenen Server.',
			h1: 'Software, die du <span class="blue">selbst betreibst</span>',
			lead: 'NeoStack entwickelt Open-Source-Software für Fernwartung, Telefonie und E-Mail. Sie läuft auf deinem eigenen Server.',
			toProducts: 'Zu den Produkten',
			toSupport: 'Support und Lizenzen',
			pileAlt: {
				bulwark: 'Das Webmail Bulwark mit Ordnerliste, Posteingang und einer geöffneten Nachricht',
				neopbx: 'Die Konsole von NeoPBX mit der Liste der Nebenstellen',
				neodesk: 'Die Konsole von NeoDesk mit der Geräteliste'
			},
			neodesk: {
				h2: 'Dein eigener <span class="blue">Remote-Desktop</span>-Server',
				lead: 'NeoDesk ist ein RustDesk-kompatibler Server in Go, mit einer Web-Konsole für die Geräte, die du betreust.',
				facts: [
					['Ein Binary', 'es erledigt die Arbeit von hbbs und hbbr aus RustDesk und liefert die Konsole aus.'],
					['Deine Clients', 'der normale RustDesk-Client verbindet sich, und NeoDesk hat eigene Apps.'],
					['Kostenlos', 'es gibt keine Bezahlversion, und jede Funktion steckt im Release für alle.']
				],
				site: 'Zu neode.sk',
				more: 'Zur Doku',
				alt: 'Die Konsole von NeoDesk: links Ordner und Gruppen, rechts die Geräte mit Plattform, letztem Kontakt und Status'
			},
			neopbx: {
				h2: 'Eine <span class="lime">Telefonanlage</span>, die du selbst betreibst',
				lead: 'NeoPBX ist ein Go-Server mit Web-Konsole auf Basis von Asterisk. Geplant ist, dass sich alles über die API, die Kommandozeile und die Konsole erledigen lässt.',
				facts: [
					['In Entwicklung', 'es gibt noch kein Release. Einen Entwicklungsstand kannst du von GitHub ausprobieren.'],
					['Auf Basis von Asterisk', 'NeoPBX bringt einen eigenen Asterisk-Build mit und entscheidet, was mit jedem Anruf passiert.'],
					['Zuerst Deutsch und Englisch', 'Ansagen in beiden Sprachen, der deutsche Rufnummernplan und Vorlagen für deutsche Anbieter.']
				],
				site: 'Auf GitHub verfolgen',
				more: 'Zu neopbx.org',
				alt: 'Die Konsole von NeoPBX: Nebenstellen mit Nummer, Name, Abteilung, Anrufer-ID und Status'
			},
			bulwark: {
				h2: '<span class="bw">Webmail</span> für Stalwart Mail Server',
				lead: 'Bulwark bringt E-Mail, Kalender, Kontakte und Dateien in einen Browser-Client, der per JMAP mit deinem eigenen Server spricht.',
				facts: [
					['Vier Apps', 'E-Mail, Kalender, Kontakte und Dateien, mit einer Suche über alle.'],
					['Für Organisationen', 'Single Sign-on und Richtlinien je Domain oder Gruppe.'],
					['Mehr als 30 Sprachen', 'darunter Arabisch, Hebräisch und Persisch, von rechts nach links geschrieben.']
				],
				site: 'Zu bulwarkmail.org',
				more: 'Demo ausprobieren',
				alt: 'Das Webmail Bulwark: links Konten und Ordner, in der Mitte der Posteingang, rechts eine geöffnete Nachricht mit zwei Anhängen'
			},
			shared: {
				h2: 'Was alle drei <span class="teal">gemeinsam</span> haben',
				rows: [
					['Open Source', 'Jedes Produkt steht unter der AGPL-3.0 und wird öffentlich auf GitHub entwickelt.'],
					['Dein Server', 'Sie laufen auf deiner eigenen Maschine oder bei einem Hoster deiner Wahl, und deine Daten bleiben dort.'],
					['Deine Anmeldung', 'Jedes kann Menschen über den OpenID-Connect-Anbieter anmelden, den du schon nutzt.'],
					['Made in the EU', 'Geschrieben und gepflegt in der EU. Die Server, die wir selbst betreiben, stehen in Deutschland.']
				]
			},
			support: {
				h2: 'Support und <span class="blue">Lizenzen</span>',
				lead: 'Die Software ist kostenlos. Bezahlen kannst du für unsere Hilfe damit.',
				body: 'Fragen und Fehler werden öffentlich und kostenlos beantwortet. Bezahlten Support und Hilfe bei der Einrichtung gibt es auf Anfrage.',
				link: 'Was du bekommen kannst'
			}
		},
		support: {
			title: 'Support und Lizenzen - NeoStack',
			description: 'Wo du Hilfe zu NeoDesk, NeoPBX und Bulwark bekommst, welchen bezahlten Support es gibt und wie Lizenzschlüssel funktionieren.',
			h1: 'Support und Lizenzen',
			lead: 'NeoDesk, NeoPBX und Bulwark sind freie Software. Diese Seite sagt, wo du Hilfe bekommst und wofür du bezahlen kannst.',
			main: [
				['free', 'Kostenlose Hilfe', [
					'<p>Fragen und Fehler werden öffentlich beantwortet, damit der Nächste mit derselben Frage die Antwort findet.</p>',
					`<ul><li>NeoDesk: ${a('https://neode.sk/de/support/', 'Support auf neode.sk')} nennt den Discord-Server und die Diskussionen auf GitHub.</li>` +
						`<li>NeoPBX: ${a(LINKS.neopbxIssues, 'die Issues auf GitHub')}. Es ist in Entwicklung und noch nicht veröffentlicht.</li>` +
						`<li>Bulwark: ${a(LINKS.bulwarkAbout, 'About and contact auf bulwarkmail.org')} sagt, welcher Kanal zu welcher Frage passt.</li></ul>`
				]],
				['paid', 'Bezahlter Support', [
					`<p>Bezahlten Support und Hilfe bei der Einrichtung gibt es für alle drei Produkte auf Anfrage. Schreib an ${mail(COMPANY.email)} und nenne das Produkt und was du brauchst.</p>`,
					`<p>Bulwark hat eigene Support-Abos. Verkauft werden sie bei ${a(LINKS.bulwarkLicensing, 'Bulwark Licensing')}, wo Kunden auch ihre Lizenzen, Rechnungen und Support-Anfragen finden.</p>`
				]],
				['keys', 'Lizenzschlüssel', [
					'<p>Der gesamte Code von NeoDesk und NeoPBX ist öffentlich und steht unter der AGPL-3.0. Das gilt auch für Enterprise-Funktionen: Funktionen, die ein Server nur mit einem Lizenzschlüssel einschaltet. Eine zweite Edition mit geschlossenem Code gibt es nicht.</p>',
					`<p>Für NeoDesk und NeoPBX ist noch kein Schlüssel im Verkauf. Wenn du erfahren willst, wann sich das ändert, schreib an ${mail(COMPANY.email)}.</p>`,
					'<p>Eine Bulwark-Lizenz schaltet nie eine Funktion ab. Sie hält fest, was du gekauft hast und für wie viele Nutzer, und sie bezahlt die Arbeit an Bulwark.</p>'
				]],
				['security', 'Sicherheitsprobleme', [
					`<p>Bitte melde eine Schwachstelle nicht öffentlich. Unter ${a('{{company}}#security', 'Unternehmen')} steht, wo jedes Produkt vertrauliche Meldungen annimmt.</p>`
				]]
			]
		},
		company: {
			title: 'Unternehmen - NeoStack',
			description: 'Wer hinter NeoStack, NeoDesk, NeoPBX und Bulwark steht, wie du uns erreichst und wo Code und Logos liegen.',
			h1: 'Unternehmen',
			lead: 'NeoStack ist der Name, den NeoDesk, NeoPBX und Bulwark teilen.',
			main: [
				['who', 'Wer wir sind', [
					'<p>NeoStack wird von der Rath &amp; Blume GbR in Hildesheim betrieben. Wir schreiben Open-Source-Software, die Organisationen auf ihren eigenen Servern betreiben.</p>',
					`<p>Die Anschrift steht im ${a('{{imprint}}', 'Impressum')}.</p>`
				]],
				['contact', 'Kontakt', [
					`<p>E-Mail: ${mail(COMPANY.email)}</p>`,
					`<p>Bei einer Frage zu einem Produkt sind dessen eigene Kanäle schneller. ${a('{{support}}', 'Support und Lizenzen')} nennt sie.</p>`
				]],
				['security', 'Sicherheit', [
					'<p>Melde eine Schwachstelle vertraulich, nie in einem öffentlichen Issue.</p>',
					`<ul><li>NeoDesk und NeoPBX: ${mail(COMPANY.security)}. In der ${a(LINKS.securityPolicy, 'Sicherheitsrichtlinie')} steht, was in die Meldung gehört und wie es weitergeht.</li>` +
						`<li>Bulwark: eine vertrauliche Meldung auf GitHub, wie es die ${a(LINKS.bulwarkSecurity, 'Sicherheitsrichtlinie')} beschreibt.</li></ul>`
				]],
				['code', 'Code', [
					`<p>NeoDesk und NeoPBX werden unter ${a(LINKS.github, 'github.com/neodeskapp')} entwickelt, Bulwark unter ${a(LINKS.bulwarkRepo, 'github.com/bulwarkmail')}. Jedes Repository enthält seine Lizenz, die AGPL-3.0.</p>`
				]],
				['logos', 'Logos', [
					`<p>Die Logos von NeoStack, NeoDesk und NeoPBX und die Regeln für ihre Verwendung liegen unter ${a(LINKS.branding, 'github.com/neodeskapp/branding')}. Die von Bulwark findest du unter ${a(LINKS.bulwarkBrand, 'bulwarkmail.org/brand')}.</p>`
				]]
			]
		},
		imprint: {
			title: 'Impressum - NeoStack',
			description: 'Wer neostack.systems betreibt: die Rath & Blume GbR in Hildesheim, mit Anschrift und Kontakt.',
			h1: 'Impressum',
			lead: 'Wer neostack.systems betreibt.',
			main: [
				['provider', 'Anbieter', ['{{address:Deutschland}}']],
				['contact', 'Kontakt', [
					`<p>E-Mail: ${mail(COMPANY.email)}</p>`,
					`<p>Sicherheitsprobleme: siehe ${a('{{company}}#security', 'Unternehmen')}.</p>`
				]],
				['more', 'Siehe auch', [`<p>${a('{{privacy}}', 'Datenschutz dieser Website')} nennt, was neostack.systems über einen Besuch aufzeichnet.</p>`]]
			]
		},
		privacy: {
			title: 'Datenschutz dieser Website - NeoStack',
			description: 'Was neostack.systems über einen Besuch aufzeichnet: das Log des Webservers und sonst nichts. Keine Cookies, keine Statistik.',
			h1: 'Datenschutz dieser Website',
			lead: 'Was neostack.systems über einen Besuch aufzeichnet. Was ein Produkt speichert und kontaktiert, steht auf dessen eigener Website und in dessen Doku.',
			main: [
				['who', 'Wer verantwortlich ist', ['{{address:Deutschland}}', `<p>E-Mail: ${mail(COMPANY.email)}</p>`]],
				['nothing', 'Keine Cookies, keine Statistik', [
					'<p>Diese Website setzt keine Cookies, speichert nichts in deinem Browser und zählt ihre Besuche nicht. Schriften, Styles und Bilder kommen von dieser Website selbst, und sie führt keine Skripte aus.</p>'
				]],
				['log', 'Das Log des Webservers', [
					'<p>Der Webserver protokolliert jede Anfrage mit der IP-Adresse des Besuchers, wie die meisten Webserver, und löscht diese Logs nach 90 Tagen. Kopien in unserem verschlüsselten nächtlichen Backup bleiben bis zu vier Monate erhalten.</p>'
				]],
				['basis', 'Warum wir das dürfen', [
					'<p>Das Log brauchen wir, um die Website zu betreiben und zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse, Artikel 6 Absatz 1 Buchstabe f DSGVO.</p>'
				]],
				['elsewhere', 'Links', [
					'<p>Die Websites der Produkte, GitHub und die anderen Websites, auf die diese verlinkt, sind eigene Dienste. Folgst du so einem Link, erhält dieser Dienst deine Anfrage, und es gelten seine eigenen Datenschutzbestimmungen.</p>'
				]],
				['email', 'Wenn du uns schreibst', ['<p>Wir nutzen deine Adresse und das, was du schreibst, um dir zu antworten.</p>']],
				['rights', 'Deine Rechte', [
					`<p>Nach der DSGVO kannst du von uns Auskunft darüber verlangen, was wir über dich speichern, und es berichtigen, löschen oder einschränken lassen, und du kannst der Nutzung widersprechen. Schreib an ${mail(COMPANY.email)}. Du kannst dich außerdem bei einer Datenschutzaufsichtsbehörde beschweren.</p>`
				]]
			]
		},
		notFound: {
			title: 'Seite nicht gefunden - NeoStack',
			description: 'Unter dieser Adresse gibt es auf neostack.systems keine Seite.',
			h1: 'Seite nicht gefunden',
			lead: 'Unter dieser Adresse gibt es keine Seite.',
			home: 'Zur Startseite'
		}
	}
};
