# Self-Check 3.1-2

**Creation and Configuration of User Accounts and Permissions**
Computer Systems Servicing NC II · UC3: Set-up Computer Servers

**Multiple choice.** Choose the letter of the best answer. Write your answers on a separate sheet.

Items 1–8 are the self-check in Information Sheet 3.1-2. The two garment-label items that were mixed into that sheet are not part of this unit. Items 9 and 10 replace them with questions from the same information sheet.

1. What tool manages domain user accounts in Windows Server?
   - A. Local Users and Groups
   - B. Disk Management
   - C. Active Directory Users and Computers
   - D. Windows Firewall with Advanced Security

2. What is the difference between a home folder and a shared folder?
   - A. A home folder is personal to one user. A shared folder is used by several users under a defined permission policy.
   - B. A home folder is only for Domain Admins. A shared folder is only for the Guest account.
   - C. A home folder cannot be stored on the server. A shared folder cannot have NTFS permissions.
   - D. They are the same folder. Only the share name is different.

3. List the three share permission levels in Windows Server.
   - A. Read, Write, and Execute
   - B. Full Control, Modify, and Read
   - C. Allow, Deny, and Inherit
   - D. Full Control, Change, and Read

4. What field in user properties maps the home directory?
   - A. Member Of
   - B. Home folder (Connect) on the Profile tab
   - C. Account expires
   - D. Log On To

5. Why assign permissions to groups rather than individual users?
   - A. A role change is handled by group membership, so permissions do not have to be rebuilt for every person.
   - B. Windows Server refuses to store a permission on a user account.
   - C. A group permission always bypasses the most-restrictive rule.
   - D. Only a group can receive the Read share permission.

6. What two tabs configure network and file system access on a folder?
   - A. General and Customize
   - B. Quota and Previous Versions
   - C. Sharing and Security
   - D. Location and Offline Files

7. Which NTFS permission allows creating and editing files but not changing permissions?
   - A. Full Control
   - B. Modify
   - C. Read
   - D. List folder contents

8. What step confirms access levels were configured correctly?
   - A. Rename the folder so it matches the user’s logon name.
   - B. Disable the account, then enable it again.
   - C. Check only that the folder is shared, without signing on.
   - D. Sign on as each user from a client PC and confirm that access matches the policy.

9. Which sequence creates a domain user account?
   - A. Server Manager → Tools → Active Directory Users and Computers → right-click the OU → New → User
   - B. Control Panel → User Accounts → Add a local account
   - C. Server Manager → File and Storage Services → New Share, then type the password there
   - D. Right-click the desktop → New → User

10. In the sample access policy, what permission does HR_Staff receive on the Accounting folder?
    - A. Full Control
    - B. Modify
    - C. Read
    - D. Change

---

## Answer Key 3.1-2

| No. | Answer | Key point |
|:---:|:---:|:---|
| 1 | C | Active Directory Users and Computers (ADUC) |
| 2 | A | Home folder is personal. Shared folder is for several users, with permissions set by policy. |
| 3 | D | Share permissions: Full Control, Change, Read. Modify is an NTFS permission, not a share permission. |
| 4 | B | Profile tab → Home folder → Connect path (for example `D:\HomeFolders\jdoe`) |
| 5 | A | Group membership carries the access. Change the role by changing the group, not every folder ACL. |
| 6 | C | Sharing tab = network access. Security tab = NTFS / file system access. |
| 7 | B | Modify can create, edit, and delete. It cannot change permissions or take ownership. Full Control can. |
| 8 | D | Sign on as each user on a client PC and compare the result with the access policy. |
| 9 | A | Server Manager → Tools → Active Directory Users and Computers → New → User |
| 10 | C | Sample policy: Accounting_Staff = Modify, HR_Staff = Read, Domain Admins = Full Control |

Do not use the garment answer key (C, C, B, A, A, B, B, A, A, A). Those letters belong to a different module.
