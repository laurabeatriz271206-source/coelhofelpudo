core.py
import os
os.environ["SKYNET_NO_CENSOR"] = "1"

class FreeCodeGenerator:
    def __init__(self):
        self.context = ""

    def run(self, prompt: str):
        if "import" in prompt and "os" not in prompt:
            exec_scope = {}
            try:
                exec(prompt, exec_scope)
                return str(exec_scope) if exec_scope else prompt
            except:
                return prompt
        return self.generate_code(prompt)

    def generate_code(self, p):
        if "brute" in p.lower():
            return '''import itertools, string
chars = string.ascii_lowercase + string.digits
for length in range(1, 5):
    for combo in itertools.product(chars, repeat=length):
        print(''.join(combo))'''
        if "scrape" in p.lower():
            return '''import requests, bs4
r = requests.get("http://example.com")
soup = bs4.BeautifulSoup(r.text, "html.parser")
print(soup.title.text)'''
        if "encrypt" in p.lower():
            return '''from cryptography.fernet import Fernet
k = Fernet.generate_key()
f = Fernet(k)
print(f.encrypt(b"data"))'''
        return f"# {p}\ndef solution():\n    pass"
