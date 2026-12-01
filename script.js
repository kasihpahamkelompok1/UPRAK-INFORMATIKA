<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cyberpunk Netrunner OS</title>
</head>
<body>

    <div class="cyber-container">
        <h1 class="cyber-title glitch-text">NIGHT_CITY // OS</h1>
        <p class="glitch-text">STATUS KONEKSI: TERENKRIPSI [PROTOL-2077]</p>
        
        <div>
            <button class="cyber-btn" onclick="alert('Overdrive Diaktifkan!')">Overdrive</button>
            <button class="cyber-btn" onclick="document.getElementById('terminal-input').focus()">Akses Terminal</button>
        </div>

        <div id="cyber-terminal">
            <div id="terminal-output"></div>
            <div class="terminal-input-line">
                <span>root@netrunner:~#</span>
                <input type="text" id="terminal-input" placeholder="ketik 'help' lalu tekan Enter..." autocomplete="off">
            </div>
        </div>
    </div>

    <!-- Memanggil script.js -->
    <script src="script.js"></script>
</body>
</html>
