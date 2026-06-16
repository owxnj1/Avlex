const PROJECTS = [
  {
    id: "network-ids",
    title: "Network Intrusion Detection System",
    category: "defensive",
    icon: "🛡️",
    shortDesc: "Custom IDS using Suricata rules and Python correlation engine for real-time alert triage.",
    tags: ["Suricata", "Python", "ELK", "Docker"],
    year: "2025",
    overview: "Designed and deployed a home-lab intrusion detection pipeline that captures network traffic, applies signature and anomaly-based detection, and correlates alerts into actionable incidents.",
    challenge: "Commercial IDS solutions were cost-prohibitive for a personal lab. Needed a reproducible stack that could scale from packet capture to dashboard visualization without vendor lock-in.",
    approach: [
      "Deployed Suricata on a mirrored SPAN port with Emerging Threats rulesets",
      "Built a Python enrichment service to deduplicate alerts and map IPs to threat intel feeds",
      "Indexed events into Elasticsearch with Kibana dashboards for analyst workflows",
      "Created playbooks for common alert types: port scans, brute force, DNS tunneling"
    ],
    outcomes: [
      "Detected 100% of lab attack scenarios from MITRE ATT&CK emulation",
      "Reduced false positives by 40% through custom correlation logic",
      "Average alert-to-triage time under 2 minutes"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "pentest-lab",
    title: "Active Directory Pentest Lab",
    category: "offensive",
    icon: "⚔️",
    shortDesc: "Full AD attack chain lab documenting Kerberoasting, lateral movement, and domain dominance.",
    tags: ["Active Directory", "BloodHound", "Impacket", "CrackMapExec"],
    year: "2025",
    overview: "Built an isolated Windows Active Directory environment to practice and document end-to-end penetration testing methodologies aligned with real-world enterprise networks.",
    challenge: "Understanding AD attack paths requires hands-on practice. Needed a safe, repeatable lab that mirrors corporate AD without risking production systems.",
    approach: [
      "Provisioned domain controller, member servers, and workstations in VirtualBox",
      "Mapped attack paths with BloodHound and executed Kerberoasting against SPN accounts",
      "Performed lateral movement via Pass-the-Hash and WMI execution",
      "Achieved domain admin through ACL abuse and DCSync demonstration"
    ],
    outcomes: [
      "Complete writeup with 15 documented attack techniques",
      "Automated lab reset script for repeatable practice sessions",
      "Used as reference material for OSCP-style AD scenarios"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "malware-sandbox",
    title: "Malware Analysis Sandbox",
    category: "research",
    icon: "🔬",
    shortDesc: "Isolated dynamic analysis environment with YARA scanning and behavioral reporting.",
    tags: ["YARA", "REMnux", "Wireshark", "Volatility"],
    year: "2024",
    overview: "Created a contained malware analysis workflow for static and dynamic examination of suspicious samples with automated IOC extraction.",
    challenge: "Analyzing unknown binaries safely requires strict network isolation and consistent tooling. Manual processes were slow and error-prone.",
    approach: [
      "Configured REMnux VM with inetsim for network simulation and no outbound traffic",
      "Wrote YARA rules for common packers and ransomware families",
      "Captured Procmon, Wireshark, and memory dumps during execution",
      "Generated Markdown reports with file hashes, registry changes, and network IOCs"
    ],
    outcomes: [
      "Analyzed 20+ malware samples from malware bazaar datasets",
      "Automated report generation cut analysis time by 60%",
      "Published IOC feeds for defensive rule creation"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "siem-dashboard",
    title: "SIEM Threat Hunting Dashboard",
    category: "defensive",
    icon: "📊",
    shortDesc: "Splunk-based detection engineering with custom searches mapped to MITRE ATT&CK techniques.",
    tags: ["Splunk", "Sigma", "MITRE ATT&CK", "Sysmon"],
    year: "2024",
    overview: "Engineered a SIEM detection suite using Splunk and Sysmon telemetry to hunt for persistence, credential access, and command-and-control activity.",
    challenge: "Default Splunk searches produced noise. Needed tuned detections with clear ATT&CK mapping for SOC-style threat hunting exercises.",
    approach: [
      "Deployed Sysmon with SwiftOnSecurity baseline on Windows endpoints",
      "Converted Sigma rules to Splunk SPL for high-fidelity detections",
      "Built dashboards grouped by MITRE tactic with drill-down capability",
      "Simulated attacks with Atomic Red Team to validate detection coverage"
    ],
    outcomes: [
      "12 production-ready detection rules with documented tuning notes",
      "85% detection rate against Atomic Red Team test cases",
      "Hunting playbook used in blue-team training scenarios"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "webapp-audit",
    title: "Web Application Security Auditor",
    category: "offensive",
    icon: "🌐",
    shortDesc: "Python CLI tool automating OWASP Top 10 checks: SQLi, XSS, CSRF, and security headers.",
    tags: ["Python", "OWASP", "Burp", "SQLMap"],
    year: "2024",
    overview: "Developed an automated web application security scanner that performs reconnaissance, vulnerability checks, and generates prioritized remediation reports.",
    challenge: "Manual web app testing is time-intensive for repetitive checks. Wanted a tool that augments Burp Suite with scripted baseline assessments.",
    approach: [
      "Built modular Python architecture for spidering, injection testing, and header analysis",
      "Integrated with OWASP ZAP API for authenticated scan workflows",
      "Implemented rate limiting and scope controls for ethical testing",
      "Output HTML/PDF reports with CVSS-scored findings"
    ],
    outcomes: [
      "Identified critical vulnerabilities in 3 intentionally vulnerable training apps",
      "Reduced baseline assessment time from 4 hours to 45 minutes",
      "Open-sourced with documentation for responsible disclosure workflows"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "ctf-platform",
    title: "CTF Challenge Platform",
    category: "research",
    icon: "🏴",
    shortDesc: "Self-hosted Jeopardy-style CTF platform with Dockerized challenges and scoreboard API.",
    tags: ["Docker", "Flask", "Redis", "CTFd"],
    year: "2023",
    overview: "Designed and hosted a capture-the-flag platform for university security club events with containerized challenges and real-time scoring.",
    challenge: "Existing CTF platforms lacked customization for event-specific branding and challenge isolation requirements.",
    approach: [
      "Forked CTFd and customized challenge deployment with Docker Compose",
      "Created 10 challenges spanning crypto, web, forensics, and pwn categories",
      "Implemented rate limiting and anti-cheat monitoring on flag submissions",
      "Built REST API for live scoreboard integration with event displays"
    ],
    outcomes: [
      "Hosted 2 successful events with 80+ participants",
      "Zero challenge container escapes during events",
      "Reusable challenge templates for future competitions"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "password-auditor",
    title: "Enterprise Password Policy Auditor",
    category: "defensive",
    icon: "🔐",
    shortDesc: "PowerShell and Python toolkit assessing AD password strength against NIST guidelines.",
    tags: ["PowerShell", "Active Directory", "Hashcat", "NIST"],
    year: "2023",
    overview: "Built a compliance auditing tool that evaluates Active Directory password policies and tests against breached password databases without exposing plaintext credentials.",
    challenge: "Organizations often have weak password policies that pass audits on paper but fail against real-world credential attacks.",
    approach: [
      "Extracted password policy settings via LDAP and Group Policy analysis",
      "Used DPAPI-safe methods to audit hash strength against HIBP breach lists",
      "Generated executive summary reports with risk ratings",
      "Provided remediation scripts for policy hardening"
    ],
    outcomes: [
      "Identified 23% of test accounts using breached passwords in lab AD",
      "Delivered NIST-aligned policy recommendations",
      "Used in security awareness training demonstrations"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "phishing-sim",
    title: "Phishing Simulation Framework",
    category: "offensive",
    icon: "📧",
    shortDesc: "GoPhish-based awareness campaign with tracking, landing pages, and metrics dashboard.",
    tags: ["GoPhish", "Awareness", "HTML", "Metrics"],
    year: "2023",
    overview: "Implemented an authorized phishing simulation program to measure and improve organizational security awareness with ethical campaign design.",
    challenge: "Security awareness requires measurable baselines. Needed a framework that simulates realistic phishing while protecting user privacy.",
    approach: [
      "Configured GoPhish with custom email templates mimicking common threats",
      "Built educational landing pages that teach after click-through",
      "Tracked open rates, click rates, and credential submission (simulated)",
      "Created anonymized reporting for management review"
    ],
    outcomes: [
      "Click rate reduced from 34% to 12% after three training cycles",
      "100% of participants received just-in-time training on failure",
      "Established quarterly simulation cadence playbook"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "wireless-audit",
    title: "Wireless Network Security Audit",
    category: "offensive",
    icon: "📡",
    shortDesc: "Documented WPA2/WPA3 assessment methodology using Aircrack-ng and hostapd-wpe.",
    tags: ["Aircrack-ng", "Kali", "802.11", "Wireshark"],
    year: "2023",
    overview: "Conducted comprehensive wireless security assessments on lab access points, evaluating encryption, rogue AP detection, and client isolation.",
    challenge: "Wireless attacks are often overlooked in security assessments. Needed structured methodology for both offensive testing and defensive recommendations.",
    approach: [
      "Performed passive monitoring with airodump-ng and channel analysis",
      "Tested WPA2 handshake capture and offline cracking workflows",
      "Evaluated WPA3-SAE resistance and downgrade attack scenarios",
      "Assessed enterprise 802.1X configurations for credential relay risks"
    ],
    outcomes: [
      "Full audit report template adopted for future assessments",
      "Discovered misconfigured guest network isolation in lab setup",
      "Hardening guide for WPA3 migration and rogue AP detection"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "log-parser",
    title: "Multi-Source Log Parser & Normalizer",
    category: "defensive",
    icon: "📋",
    shortDesc: "Python ETL pipeline ingesting Apache, Windows, and firewall logs into unified schema.",
    tags: ["Python", "Regex", "JSON", "Elasticsearch"],
    year: "2022",
    overview: "Developed a log normalization pipeline that ingests heterogeneous log sources and outputs a unified JSON schema for downstream SIEM ingestion.",
    challenge: "Different log formats prevented cross-source correlation. Manual parsing was brittle and didn't scale.",
    approach: [
      "Defined a common event schema with source, timestamp, action, and actor fields",
      "Built regex and grok parsers for Apache, IIS, Windows Security, and iptables",
      "Added validation and dead-letter queue for malformed entries",
      "Shipped normalized events to Elasticsearch via bulk API"
    ],
    outcomes: [
      "Processing throughput of 10,000 events/second on lab hardware",
      "Enabled cross-source queries linking web attacks to firewall blocks",
      "Reduced SIEM onboarding time for new log sources by 70%"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "ransomware-sim",
    title: "Ransomware Response Simulation",
    category: "research",
    icon: "🦠",
    shortDesc: "Tabletop and technical simulation of ransomware incident from detection through recovery.",
    tags: ["IR", "Backup", "Forensics", "Playbooks"],
    year: "2022",
    overview: "Created an end-to-end ransomware incident response exercise combining technical indicators, containment procedures, and recovery validation.",
    challenge: "Teams often lack practical experience with ransomware timelines. Needed a safe simulation that exercises both technical and procedural responses.",
    approach: [
      "Deployed simulated ransomware behavior in isolated VMs (no actual encryption of production data)",
      "Triggered EDR/SIEM alerts and ran containment playbooks",
      "Practiced evidence preservation and root cause analysis",
      "Validated backup restoration and RTO/RPO metrics"
    ],
    outcomes: [
      "RTO improved from 8 hours to 3 hours after two exercise iterations",
      "Documented 12-step IR playbook with role assignments",
      "Identified gaps in backup testing and network segmentation"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  },
  {
    id: "osint-toolkit",
    title: "OSINT Reconnaissance Toolkit",
    category: "research",
    icon: "🔍",
    shortDesc: "Automated OSINT gathering for domains, emails, and social footprints with ethical use guidelines.",
    tags: ["OSINT", "Python", "APIs", "Recon-ng"],
    year: "2022",
    overview: "Assembled a reconnaissance toolkit that automates open-source intelligence gathering for authorized penetration testing and security assessments.",
    challenge: "Manual OSINT is fragmented across dozens of tools and websites. Needed a unified CLI with rate limiting and scope documentation.",
    approach: [
      "Integrated Shodan, Hunter.io, and theHarvester APIs with key management",
      "Built domain enumeration, email discovery, and subdomain brute-forcing modules",
      "Added scope validation and audit logging for ethical use",
      "Exported results to Markdown and JSON for report inclusion"
    ],
    outcomes: [
      "Recon phase time reduced by 50% in lab pentest engagements",
      "Comprehensive ethical use and legal disclaimer documentation",
      "Used in bug bounty recon workflows with strict scope checks"
    ],
    links: { demo: "#", repo: "https://github.com/owenjohnson" }
  }
];
