pipeline {
    agent any

    parameters {
        choice(
            name: 'BROWSER',
            choices: ['chrome', 'edge', 'electron', 'parallel'],
            description: 'Select browser or parallel execution'
        )

        booleanParam(
            name: 'PARALLEL_GROUPS',
            defaultValue: false,
            description: 'Run test folders in parallel'
        )
    }

    environment {
        NO_COLOR = '1'
        FORCE_COLOR = '0'
    }

    stages {
        stage('Run Cypress Tests') {
            when {
                expression {
                    params.BROWSER != 'parallel' && !params.PARALLEL_GROUPS
                }
            }
            steps {
                dir('C:/Users/dilya/MyTasks/cypress2') {
                    bat "npx cypress run --browser ${params.BROWSER}"
                }
            }
        }

        stage('Parallel Browser Tests') {
            when {
                expression { params.BROWSER == 'parallel' }
            }
            parallel {
                stage('Chrome') {
                    steps {
                        dir('C:/Users/dilya/MyTasks/cypress2') {
                            bat 'npx cypress run --browser chrome --config trashAssetsBeforeRuns=false,screenshotOnRunFailure=false,video=false'
                        }
                    }
                }

                stage('Edge') {
                    steps {
                        dir('C:/Users/dilya/MyTasks/cypress2') {
                            bat 'npx cypress run --browser edge --config trashAssetsBeforeRuns=false,screenshotOnRunFailure=false,video=false'
                        }
                    }
                }
            }
        }

        stage('Parallel Folder Tests') {
            when {
                expression { params.PARALLEL_GROUPS }
            }
            parallel {
                stage('Group 1') {
                    steps {
                        dir('C:/Users/dilya/MyTasks/cypress2') {
                            bat 'npx cypress run --browser chrome --spec "cypress/e2e/group1/*.cy.js" --config trashAssetsBeforeRuns=false,screenshotOnRunFailure=false,video=false'
                        }
                    }
                }

                stage('Group 2') {
                    steps {
                        dir('C:/Users/dilya/MyTasks/cypress2') {
                            bat 'npx cypress run --browser chrome --spec "cypress/e2e/group2/*.cy.js" --config trashAssetsBeforeRuns=false,screenshotOnRunFailure=false,video=false'
                        }
                    }
                }
            }
        }
    }
}