# Pubblica le regole di Firestore del progetto partecipazioni-digitali-sposi (14/12/2026).
# Uso in Cloud Shell:  python3 pubblica_regole.py            -> regole nuove (firestore.rules)
#                      python3 pubblica_regole.py indietro   -> rimette le regole del 10/12 (firestore_backup_10-12.rules)
# Prima Google controlla che le regole siano scritte bene: se c'è un errore non viene pubblicato niente.
import json, subprocess, sys, urllib.request, urllib.error
P = "partecipazioni-digitali-sposi"
BASE = "https://partecipazioni-digitali.github.io/firebase/"
FILE = "firestore_backup_10-12.rules" if len(sys.argv) > 1 and sys.argv[1] == "indietro" else "firestore.rules"
tok = subprocess.run(["gcloud", "auth", "print-access-token"], capture_output=True, text=True).stdout.strip()
if not tok:
    sys.exit("ERRORE: non riesco a ottenere l'accesso a Google (gcloud). Nessuna modifica fatta.")
regole = urllib.request.urlopen(BASE + FILE + "?x=" + str(abs(hash(tok)) % 99999)).read().decode()
def chiama(metodo, url, dati):
    req = urllib.request.Request(url, data=json.dumps(dati).encode(), method=metodo,
        headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json", "x-goog-user-project": P})
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        sys.exit("ERRORE " + str(e.code) + ":\n" + e.read().decode()[:2000] + "\n>>> NESSUNA MODIFICA PUBBLICATA.")
rs = chiama("POST", f"https://firebaserules.googleapis.com/v1/projects/{P}/rulesets",
            {"source": {"files": [{"name": "firestore.rules", "content": regole}]}})
rel = chiama("PATCH", f"https://firebaserules.googleapis.com/v1/projects/{P}/releases/cloud.firestore",
             {"release": {"name": f"projects/{P}/releases/cloud.firestore", "rulesetName": rs["name"]}})
print(">>> REGOLE PUBBLICATE (" + FILE + "):", rel.get("rulesetName", ""))
