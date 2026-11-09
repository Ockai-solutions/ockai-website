
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Datenschutzerklärung",
    description:
        "Informationen zur Verarbeitung personenbezogener Daten und zum Datenschutz auf der Website von oCKai.",
};

export default function Datenschutz() {
    return (
        <main className="px-6 py-20 md:px-10 md:py-28">
            <article className="mx-auto max-w-4xl space-y-12 text-base leading-8 text-foreground/85">
                <header>
                    <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                        Datenschutz
                    </h1>
                </header>

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">1. Verantwortlicher</h2>
                    <p>Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:</p>
                    <p>
                        <strong>Can Karsten</strong>
                        <br />
                        Andreas-Bräm-Str. 42
                        <br />
                        47506 Neukirchen-Vluyn
                        <br />
                        Deutschland
                    </p>
                    <p>
                        E-Mail: <a className="underline underline-offset-4" href="mailto:cakado.business@gmail.com">c.karsten@ockai.de</a>
                    </p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">2. Allgemeine Hinweise</h2>
                    <p>Der Schutz Ihrer personenbezogenen Daten ist uns wichtig.</p>
                    <p>
                        Wir verarbeiten personenbezogene Daten ausschließlich im Rahmen der geltenden gesetzlichen Datenschutzbestimmungen, insbesondere der Datenschutz-Grundverordnung (DSGVO).
                    </p>
                    <p>
                        Diese Website verwendet <strong>keine Analyse-, Tracking- oder Werbedienste</strong>. Es werden keine Nutzerprofile zu Analyse- oder Marketingzwecken erstellt.
                    </p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">3. Aufruf der Website und Server-Log-Dateien</h2>
                    <p>Beim Aufruf unserer Website können durch den Betrieb des Webservers technisch notwendige Daten verarbeitet und in Server-Log-Dateien gespeichert werden.</p>
                    <p>Hierzu können insbesondere gehören:</p>
                    <ul className="list-disc space-y-2 pl-6">
                        <li>IP-Adresse des zugreifenden Geräts</li>
                        <li>Datum und Uhrzeit des Zugriffs</li>
                        <li>aufgerufene Internetseite bzw. Datei</li>
                        <li>übertragene Datenmenge</li>
                        <li>verwendeter Browser und Browserversion</li>
                        <li>verwendetes Betriebssystem</li>
                        <li>gegebenenfalls die zuvor besuchte Internetseite (Referrer)</li>
                    </ul>
                    <p>Die Verarbeitung dieser Daten erfolgt ausschließlich zur technischen Bereitstellung, Sicherheit und Stabilität unserer Website sowie zur Erkennung und Abwehr von Angriffen oder missbräuchlicher Nutzung.</p>
                    <p>Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht in einem sicheren und störungsfreien Betrieb unserer Website.</p>
                    <p>Die Server-Log-Dateien werden gelöscht, sobald sie für die genannten Zwecke nicht mehr erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
                    <p><strong>Hinweis:</strong> Die tatsächlich gespeicherten Daten und die Speicherdauer hängen von der Konfiguration des von uns betriebenen Webservers ab.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">4. Kontaktformular</h2>
                    <p>Auf unserer Website steht ein Kontaktformular zur Verfügung, über das Sie mit uns Kontakt aufnehmen können.</p>
                    <p>Wenn Sie das Kontaktformular nutzen, werden die von Ihnen eingegebenen Daten verarbeitet. Hierzu können insbesondere gehören:</p>
                    <ul className="list-disc space-y-2 pl-6">
                        <li>Name</li>
                        <li>E-Mail-Adresse</li>
                        <li>Nachricht</li>
                        <li>weitere Angaben, die Sie freiwillig im Formular übermitteln</li>
                    </ul>
                    <p>Die Verarbeitung erfolgt ausschließlich zur Bearbeitung und Beantwortung Ihrer Anfrage.</p>
                    <p>Rechtsgrundlage für die Verarbeitung ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht darin, Ihre Anfrage zu bearbeiten und mit Ihnen zu kommunizieren.</p>
                    <p>Sofern Ihre Anfrage auf den Abschluss oder die Durchführung eines Vertrags gerichtet ist, kann die Verarbeitung zusätzlich auf Art. 6 Abs. 1 lit. b DSGVO beruhen.</p>
                    <p>Die über das Kontaktformular übermittelten Daten werden nur so lange gespeichert, wie dies zur Bearbeitung Ihrer Anfrage erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.</p>
                    <p>Eine Weitergabe der über das Kontaktformular übermittelten Daten an Dritte erfolgt grundsätzlich nicht, sofern keine gesetzliche Verpflichtung hierzu besteht.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">5. Cookies</h2>
                    <p>Diese Website verwendet <strong>keine Cookies zu Analyse-, Tracking-, Werbe- oder Marketingzwecken</strong>.</p>
                    <p>Es werden keine Cookies eingesetzt, um das Nutzungsverhalten der Besucher zu analysieren oder Nutzerprofile zu erstellen.</p>
                    <p>Sollten für den technisch notwendigen Betrieb der Website durch WordPress oder einzelne technische Funktionen technisch notwendige Cookies verwendet werden, dienen diese ausschließlich der Bereitstellung der jeweiligen Funktion und nicht der Analyse oder dem Tracking des Nutzungsverhaltens.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">6. Keine Analyse- und Trackingdienste</h2>
                    <p>Wir verwenden auf dieser Website keine Dienste wie:</p>
                    <ul className="list-disc space-y-2 pl-6">
                        <li>Google Analytics</li>
                        <li>Matomo</li>
                        <li>Plausible Analytics</li>
                        <li>Meta Pixel</li>
                        <li>Google Ads</li>
                        <li>andere vergleichbare Analyse- oder Trackingdienste</li>
                    </ul>
                    <p>Es findet kein personenbezogenes Nutzertracking zu Analyse- oder Werbezwecken statt.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">7. Keine Benutzerkonten und Kommentarfunktion</h2>
                    <p>Diese Website bietet keine Möglichkeit zur Registrierung oder Erstellung eines Benutzerkontos.</p>
                    <p>Eine Kommentarfunktion ist ebenfalls nicht vorhanden.</p>
                    <p>Daher werden über diese Funktionen keine personenbezogenen Daten erhoben.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">8. Empfänger personenbezogener Daten</h2>
                    <p>Personenbezogene Daten werden grundsätzlich nur verarbeitet, soweit dies für den Betrieb der Website oder die Bearbeitung einer Anfrage erforderlich ist.</p>
                    <p>Eine Weitergabe an Dritte erfolgt grundsätzlich nicht, es sei denn, wir sind hierzu gesetzlich verpflichtet oder die Weitergabe ist zur Erfüllung eines Vertrags bzw. zur Bearbeitung Ihrer Anfrage erforderlich.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">9. Datensicherheit</h2>
                    <p>Wir treffen angemessene technische und organisatorische Maßnahmen, um personenbezogene Daten vor Verlust, Zerstörung, Manipulation und unberechtigtem Zugriff zu schützen.</p>
                    <p>Da die Website auf einem von uns selbst betriebenen Server bereitgestellt wird, achten wir auf eine angemessene Absicherung der eingesetzten Systeme.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">10. Ihre Rechte</h2>
                    <p>Sie haben nach Maßgabe der gesetzlichen Voraussetzungen insbesondere folgende Rechte:</p>
                    <ul className="list-disc space-y-2 pl-6">
                        <li>Recht auf Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten gemäß Art. 15 DSGVO</li>
                        <li>Recht auf Berichtigung unrichtiger oder unvollständiger Daten gemäß Art. 16 DSGVO</li>
                        <li>Recht auf Löschung Ihrer personenbezogenen Daten gemäß Art. 17 DSGVO</li>
                        <li>Recht auf Einschränkung der Verarbeitung gemäß Art. 18 DSGVO</li>
                        <li>Recht auf Datenübertragbarkeit gemäß Art. 20 DSGVO</li>
                        <li>Recht auf Widerspruch gegen die Verarbeitung gemäß Art. 21 DSGVO, sofern die gesetzlichen Voraussetzungen hierfür vorliegen</li>
                    </ul>
                    <p>Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten zu beschweren.</p>
                </section>

                <hr className="border-border" />

                <section className="space-y-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">11. Änderungen dieser Datenschutzerklärung</h2>
                    <p>Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich die rechtlichen Anforderungen oder die Funktionen unserer Website ändern.</p>
                    <p>Es gilt jeweils die zum Zeitpunkt Ihres Besuchs auf unserer Website veröffentlichte Datenschutzerklärung.</p>
                </section>
            </article>
        </main>
    );
}
