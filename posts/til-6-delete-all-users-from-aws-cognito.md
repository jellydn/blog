---
author: Dung Huynh
date: "09/01/2020 6:10 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 6 - Delete all users from AWS Cognito"
description: Bulk-delete every user in an AWS Cognito user pool with the CLI and jq
tag:
  - aws
  - aws cognito
  - cli
---

Today I learned how to delete every user in an AWS Cognito user pool with the AWS CLI. Cognito has no "delete all users" button.

## Delete the users

The CLI auto-paginates `list-users`, so I can pipe every username into `admin-delete-user`. Preview the usernames first and run this only against the intended test pool because deletion cannot be undone.

```sh
aws cognito-idp list-users --user-pool-id POOL_ID \
  | jq -r '.Users | .[] | .Username' \
  | while IFS= read -r uname; do
      aws cognito-idp admin-delete-user \
        --user-pool-id POOL_ID \
        --username "$uname"
    done
```

## Key takeaway

`list-users` plus `admin-delete-user` clears a test pool, but the deletion cannot be undone, so confirm the `--user-pool-id` first.
