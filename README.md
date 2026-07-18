<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>InternShield AI</title>

    <link rel="stylesheet" href="style.css">

    <script src="https://cdn.jsdelivr.net/npm/tesseract.js@4/dist/tesseract.min.js"></script>

</head>

<body>

    <canvas id="particleCanvas"></canvas>

    <div class="app-wrapper">

        <!-- SIDEBAR -->

        <div class="sidebar">

            <div class="sidebar-logo">

                <div class="sidebar-brand">
                    <span class="brand-name">InternShield AI</span>
                    <span class="brand-sub">Fraud Detector</span>
                </div>

            </div>

            <div class="sidebar-nav">

                <button class="nav-item active" data-tab="analyze">
Analyze Poster
</button>

                <button class="nav-item" data-tab="history">
History
</button>

                <button class="nav-item" data-tab="guide">
Guide
</button>

            </div>

            <div class="sidebar-footer">
                <div class="ai-dot"></div>
                AI System Active
            </div>

        </div>


        <!-- MAIN CONTENT -->

        <div class="main-content">

            <div class="top-bar">
                <div class="page-title">Internship Poster Scanner</div>

                <div class="accuracy-pill">
                    AI Accuracy ~ 92%
                </div>
            </div>


            <!-- ANALYZE TAB -->

            <div class="tab-panel active" id="analyze">

                <div class="hero-strip">

                    <div class="hero-text">
                        <h1>Detect Fake Internship Posters</h1>
                        <p>Upload or paste internship poster text and our AI system will analyze scam indicators.</p>
                    </div>

                </div>

                <div class="card">

                    <div class="card-header">
                        <div class="card-title">Poster Upload</div>
                    </div>

                    <div class="card-body">

                        <label class="upload-zone" id="uploadZone">

<div class="upload-content">

<div class="upload-main">Upload Internship Poster</div>

<div class="upload-sub">Drag & drop or <strong>browse file</strong></div>

</div>

<input type="file" id="fileInput" accept="image/*">

</label>

                        <img id="preview" class="preview-img">

                    </div>

                    <div class="card-footer">

                        <button class="analyze-btn" id="analyzeBtn">
Analyze Poster
<div class="btn-spinner" id="spinner"></div>
</button>

                    </div>

                </div>


                <!-- RESULT -->

                <div id="resultContainer"></div>

            </div>



            <!-- HISTORY TAB -->

            <div class="tab-panel" id="history">

                <div id="historyList"></div>

            </div>



            <!-- GUIDE TAB -->

            <div class="tab-panel" id="guide">

                <div class="guide-grid">

                    <div class="guide-card">
                        <span class="guide-num">01</span>
                        <h3>Check Email Domain</h3>
                        <p>Real companies rarely use Gmail or Yahoo.</p>
                    </div>

                    <div class="guide-card">
                        <span class="guide-num">02</span>
                        <h3>Watch Registration Fees</h3>
                        <p>Most legitimate internships never require payment.</p>
                    </div>

                    <div class="guide-card">
                        <span class="guide-num">03</span>
                        <h3>Verify Company Website</h3>
                        <p>Always confirm company authenticity.</p>
                    </div>

                </div>

            </div>

        </div>

    </div>

    <script src="script.js"></script>

</body>

</html>
