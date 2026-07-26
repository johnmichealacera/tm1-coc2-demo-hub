# Range of Variables & Evidence Guide
## CSS NC II — Unit 3: Set-up Computer Servers
### LO1: Set-up User Access

---

## Do We "Answer" the Range of Variables and Evidence Guide?

**Short answer: No — but you must read, understand, and use them.**

The Range of Variables and the Evidence Guide are **not forms to fill out**.
They come directly from TESDA's **Training Regulations (TR)** for the
qualification and are fixed reference documents. You do not write answers
into them. Instead, they serve two very specific purposes for a trainer:

| Document | What it is | How you use it |
|---|---|---|
| **Range of Variables** | Defines the *scope and boundaries* of what the learning content must cover | Guides your choice of learning content, examples, tools, and environment |
| **Evidence Guide** | Defines *how competency is assessed* and what knowledge/skills must be proven | Guides your assessment plan, the type of evidence you accept, and what to observe |

Think of them as the **rules of the game**: TESDA wrote them, you follow
them. Your session plan, learning content, and assessment plan are all
built *on top of* what these two documents specify.

---

## Range of Variables
### For LO1: Set-up User Access (PC 1.1 – 1.3)

The Range of Variables tells you every condition, tool, context, or
variation under which the performance criteria may apply. When you plan
your learning content, you must ensure your instruction covers all
relevant ranges below.

---

### Variable 1 — Network Operating System (NOS)

The NOS referred to in PC 1.1 and 1.2 may include any of the following:

| Category | Examples |
|---|---|
| Windows Server | Windows Server 2016, 2019, 2022 |
| Windows Desktop (lab context) | Windows 10 Pro / Windows 11 Pro with local user management |
| Linux-based Server | Ubuntu Server, CentOS, Debian Server |
| Legacy (for reference) | Windows Server 2012 R2 |

> **What this means for your session:** Your demonstration and task sheets
> must be based on at least one NOS. In most TESDA CSS NC II training
> centers, **Windows Server** is the standard. However, trainees should
> know that the concept applies across NOS platforms.

---

### Variable 2 — User Folder

PC 1.1 states the user folder must be *"created in accordance with NOS
features."* The user folder may refer to:

- **Home folder** — a personal folder automatically mapped to a user
  account on login
- **Shared folder** — a folder accessible by multiple users with
  defined permission levels
- **Network drive mapped folder** — a folder on the server mapped as a
  drive letter on the client machine (e.g., `H:\` or `Z:\`)
- **Profile folder** — the folder storing the user's desktop, documents,
  and settings

> **What this means for your session:** Task Sheet 3.1-1 must walk
> trainees through creating at least a home folder or shared folder
> using the NOS interface (e.g., File and Storage Services in Windows
> Server Manager).

---

### Variable 3 — User Access Level

PC 1.2 requires access levels to be *"configured based on NOS features
and established network access policies/end-user requirements."*
Access levels may include:

| Access Level | Description |
|---|---|
| **Administrator** | Full control over the system and all resources |
| **Standard User** | Can use applications and change non-system settings |
| **Power User** | Elevated rights; can install some software (legacy role) |
| **Guest** | Very limited access; no persistent changes |
| **Read-only** | Can view files/folders but cannot modify or delete |
| **Read/Write** | Can view and modify files/folders |
| **Full Control** | Can view, modify, delete, and change permissions |
| **No Access / Deny** | Explicitly blocked from accessing a resource |

> **What this means for your session:** Trainees must be able to
> configure NTFS permissions and share permissions on folders. Your
> Information Sheet 3.1-1 and Task Sheet 3.1-2 must cover how to set
> these levels through the NOS graphical interface or command line.

---

### Variable 4 — Network Access Policies / End-User Requirements

PC 1.2 and 1.3 both reference *"established network access policies"*
and *"end-user requirements."* These may take the form of:

- Company IT security policy documents
- Organizational charts showing who gets what level of access
- Role-based access control (RBAC) matrices
- Scenarios provided by the trainer during assessment
  (e.g., *"The Accounting department must have read-only access to the
  HR folder"*)

> **What this means for your session:** You do not need a real company
> policy. During training and assessment, the **trainer provides a
> scenario** that acts as the "established policy." Trainees are
> evaluated on whether they correctly apply the rules in that scenario.

---

### Variable 5 — Security Check (PC 1.3)

The security check referred to in PC 1.3 may include any of the
following actions performed on the NOS:

| Security Check Type | What it involves |
|---|---|
| **Password policy verification** | Checking that minimum length, complexity, and expiry rules are enforced |
| **Account lockout policy** | Verifying that accounts lock after a set number of failed login attempts |
| **Permission audit** | Reviewing that each user/group has only the access level they should have |
| **Access log review** | Checking event logs to confirm who accessed what and when |
| **Account status check** | Confirming that disabled or guest accounts are properly restricted |

> **What this means for your session:** Task Sheet 3.1-2 (your
> Demonstration row) should cover at least the password policy check
> and permission audit, as these are the most commonly assessed
> security checks in CSS NC II practical exams.

---

## Evidence Guide
### For LO1: Set-up User Access (PC 1.1 – 1.3)

The Evidence Guide tells you what **proof** a trainee must produce to
be declared competent. It covers four areas:

---

### 1. Critical Aspects of Competency

These are the **non-negotiable outputs**. A trainee who cannot do these
is **not yet competent**, regardless of anything else:

1. **User folder is created** using the correct NOS tools and saved in
   the appropriate directory (PC 1.1)
2. **User access level is correctly configured** — permissions assigned
   match the scenario/policy given (PC 1.2)
3. **Security check is performed and documented** — the trainee can
   demonstrate that the environment meets the access policy (PC 1.3)

---

### 2. Required Knowledge

Before a trainee can be assessed, they must be able to demonstrate
understanding of the following:

- Types of user accounts available in the NOS
  (local, domain, built-in accounts)
- How NTFS permissions and Share permissions work and how they interact
- The difference between allowing and denying permissions
- What a network access policy is and how to read/interpret one
- Basic security concepts: least privilege, need-to-know, separation of duties
- How to navigate the NOS interface for user and folder management
  (e.g., Computer Management, Active Directory Users and Computers,
  File Explorer advanced sharing settings)

> **Assessment implication:** Your **Written Examination** must test
> these knowledge areas. A trainee can pass the practical but still
> be marked not yet competent if they cannot explain *why* they did
> what they did.

---

### 3. Required Skills

Trainees must be observed **performing** these skills during assessment:

- Creating a user account in the NOS (local or domain)
- Creating and naming a folder with the correct directory path
- Assigning the user account to the correct group
- Setting NTFS and/or share permissions on a folder
- Verifying the result by logging in as the new user
- Running or navigating to security/policy settings to perform a check
- Interpreting and applying a given access policy scenario

> **Assessment implication:** These are exactly what your
> **Performance Criteria Checklist 3.1-2** should measure — one
> checkbox per observable skill.

---

### 4. Method of Assessment

TESDA specifies the following methods as acceptable for this LO:

| Method | When used | What it proves |
|---|---|---|
| **Written Examination** | Before or after practical | Tests knowledge (Required Knowledge above) |
| **Practical / Performance Examination** | During or after training | Tests skills (Required Skills above) |
| **Direct Observation** | During the practical exam | Trainer watches and checks off the Performance Criteria Checklist |
| **Third-party Report** | Optional / supplementary | Feedback from a workplace supervisor if applicable |
| **Portfolio of Evidence** | Optional | Includes screenshots, printed configuration reports, or logs |

> **For a school-based TESDA training center**, the most common methods
> used are the **Written Examination** and the
> **Practical/Performance Examination with Direct Observation**. These
> are the two you have in your session plan's Assessment Plan section —
> so your plan is correctly aligned.

---

### 5. Resource Implications

For a trainee to be assessed, the following must be available:

- At least one computer with a supported NOS installed
  (Windows Server is recommended for CSS NC II)
- Network connection or a simulated local network (can use a switch and
  two PCs in a lab setting)
- A scenario document or access policy handout (prepared by trainer)
- Performance Criteria Checklist (one per trainee)
- A user account with administrative rights for the trainee to use
  during the assessment

---

## Summary: How the Range of Variables and Evidence Guide Connect to Your Session Plan

```
TESDA Training Regulations
        │
        ├── Performance Criteria  ──────────► Learning Content rows in your session plan
        │   (PC 1.1, 1.2, 1.3)                (what to teach)
        │
        ├── Range of Variables   ──────────► Depth of your Information Sheets & Task Sheets
        │   (NOS types, access levels,         (how broadly to teach it)
        │    folder types, policies)
        │
        └── Evidence Guide       ──────────► Assessment Plan (Section C of your session plan)
            (knowledge, skills,               (how to measure it)
             critical aspects,
             assessment methods)
```

**In short:** The Range of Variables tells you *what world your lesson
must cover*, and the Evidence Guide tells you *what proof you need to
collect*. Your session plan is the bridge between the two — it is your
plan for how to prepare trainees to meet both requirements.

---

*Reference: TESDA Training Regulations — Computer Systems Servicing NC II*
*Unit of Competency 3: Set-up Computer Servers*
*Learning Outcome 1: Set-up User Access*
