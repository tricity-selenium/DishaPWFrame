pipeline
{
   agent any

  tools {
        nodejs 'NodeJS'
    }

  stages
  {
   stage('Checkout Code') {
            steps {
                echo 'Cloning Playwright project from GitHub'

                git branch: 'main',
                    url: 'https://github.com/tricity-selenium/DishaPWFrame.git'
            }
        }

    stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

   stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

    stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test --project=chromium --workers=1'
            }
        }

  }

  post
  {
    always
    {
     publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])


    }
  } 

}
