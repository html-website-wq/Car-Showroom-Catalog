# deploy.ps1

# Stop on any error
$ErrorActionPreference = "Stop"

function Check-GitChanges {
    $status = git status --porcelain
    if ([string]::IsNullOrEmpty($status)) {
        return $false
    }
    return $true
}

try {
    Write-Host "Starting deployment process..."

    # Check for uncommitted changes
    if (-not (Check-GitChanges)) {
        Write-Host "No changes to commit. Exiting."
        exit 0
    }

    # Get commit message
    $commitMessage = Read-Host "Enter commit message (default: Deploying changes)"
    if ([string]::IsNullOrEmpty($commitMessage)) {
        $commitMessage = "Deploying changes"
    }

    # Choose branch (default: main)
    $branch = Read-Host "Enter branch to push to (default: main)"
    if ([string]::IsNullOrEmpty($branch)) {
        $branch = "main"
    }

    # Confirm before push
    $confirm = Read-Host "Build, commit and push to branch '$branch'? (Y/N)"
    if ($confirm -notin@("Y", "y")) {
        Write-Host "Deployment cancelled."
        exit 0
    }

    # Optional: Run tests before build (uncomment if you have tests)
    # Write-Host "Running tests..."
    # npm test


function Send-EmailNotification {
    param(
        [string]$to,
        [string]$subject,
        [string]$body
    )

    $smtpServer = "smtp.gmail.com"
    $smtpPort = 587
    $smtpUser = "your.email@gmail.com"
    $smtpPass = "your_app_password"  # Use App Password for Gmail, NOT your main password

    $message = New-Object System.Net.Mail.MailMessage
    $message.From = $smtpUser
    $message.To.Add($to)
    $message.Subject = $subject
    $message.Body = $body
    $message.IsBodyHtml = $false

    $smtp = New-Object Net.Mail.SmtpClient($smtpServer, $smtpPort)
    $smtp.EnableSsl = $true
    $smtp.Credentials = New-Object System.Net.NetworkCredential($smtpUser, $smtpPass);

    $smtp.Send($message)
    Write-Host "Email notification sent to $to"
}


Write-Host "1. Building the React app..."
npm run build

Write-Host "2. Adding changes to git..."
git add .

Write-Host "3. Committing changes..."
$commitMessage = Read-Host "Enter commit message"
if ([string]::IsNullOrEmpty($commitMessage)) {
    $commitMessage = "Deploying changes"
}
git commit -m $commitMessage

Write-Host "4. Pushing to GitHub..."
git push origin main

Write-Host "Deployment process complete! Check Netlify for your live site."

# Send notifications
# Uncomment the one you want to use

# Email
# Send-EmailNotification -to "recipient@example.com" -subject "Deployment Successful" -body "Your React app was deployed successfully to branch $branch."
}
catch {
Write-Host "Error occured: $_."
exit 1
function Bump-Version {
    $packageFile = "package.json"
    if (-Not (Test-Path $packageFile)) {
        Write-Host "package.json not found."
        exit 1
    }

    $packageJson = Get-Content $packageFile -Raw | ConvertFrom-Json

    $version = $packageJson.version
    Write-Host "Current version: $version"

    # Split version into parts
    $parts = $version -split "\."

    if ($parts.Length -ne 3) {
        Write-Host "Version format unexpected. Expected 'major.minor.patch'."
        exit 1
    }

    # Increment patch version (last part)
    $patch = [int]$parts[2] + 1
    $newVersion = "$($parts[0]).$($parts[1]).$patch"

    Write-Host "Bumping version to: $newVersion"

    # Update packageJson object
    $packageJson.version = $newVersion

    # Convert back to JSON with indentation
    $jsonOutput = $packageJson | ConvertTo-Json -Depth 10

    # Save updated package.json (pretty format)
    # ConvertTo-Json changes formatting, so reformatting with indentation
    # You can write back like this:
    Set-Content -Path $packageFile -Value $jsonOutput -Encoding UTF8

    return $newVersion
    Write-Host "Updated package.json to version $newVersion"
    }
}