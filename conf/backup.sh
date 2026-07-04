#!/bin/sh

#Slack values
SKACK_URL=$(aws ssm get-parameter --name "/VAULT/SLACK" --region ap-south-1 --query "Parameter.Value" --output text)

BACKUP_PATH="/opt/vault/backups"
BACKUP_DIR="$BACKUP_PATH/$(date +\%Y-\%m)"
BACKUP_FILE="$BACKUP_DIR/vault-$(date +\%F).snap"

# export the env before execute
export VAULT_ADDR='http://127.0.0.1:8200'

# Check if Vault service is running
check=$(sudo systemctl is-active vault)

if [ "$check" = "active" ]; then
  # Create backup directory if it doesn't exist
  mkdir -p $BACKUP_DIR || true
  
  # Take snapshot
  vault operator raft snapshot save $BACKUP_FILE

  # If the first argument is provided, upload to S3
    aws s3 cp $BACKUP_FILE "s3://vault-prod-server/vault-backups/$(date +%Y-%m)/"

  # Clean up backup file
  sudo rm -f $BACKUP_FILE
else
  # Send failure notification to Slack
  curl -X POST -H 'Content-type: application/json' --data '{"text":"Vault backup failed! Check the server."}' $SKACK_URL
fi