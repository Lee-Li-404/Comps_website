import React from "react";

export default function History() {
  return (
    <div className="section">
      <h1>The Morris Worm</h1>

      <p>
        In November 1988, a graduate student named Robert T. Morris released a
        program onto the early internet that would later become known as the
        Morris Worm. It is widely considered the first major self-propagating
        worm to spread across the internet.
      </p>

      <p>
        At the time, the internet was still small and largely used by
        universities and research institutions. Security was not a major design
        concern, and many systems trusted each other by default.
      </p>

      <p>
        Morris designed the worm to measure the size of the internet by
        spreading from machine to machine. Instead of simply counting systems,
        however, the worm replicated itself automatically across vulnerable
        computers.
      </p>

      <h2>The Early Internet</h2>

      <p>
        In 1988, the internet consisted of roughly sixty thousand connected
        machines. Many of these systems ran the UNIX operating system,
        particularly the 4.3BSD distribution used at universities and research
        labs.
      </p>

      <p>
        Network services were often exposed directly to the internet and assumed
        that incoming connections were trustworthy. This environment made it
        possible for a self-propagating program to move quickly between
        machines.
      </p>

      <h2>How the Worm Spread</h2>

      <p>
        The Morris Worm spread by exploiting several vulnerabilities that were
        common on UNIX systems at the time.
      </p>

      <ul>
        <li>Sendmail debug mode allowed remote command execution</li>
        <li>The fingerd service contained a buffer overflow vulnerability</li>
        <li>Weak passwords allowed login through remote shell services</li>
      </ul>

      <p>
        By combining these techniques, the worm could compromise a machine and
        then install a new copy of itself, allowing the infection to continue
        spreading across the network.
      </p>

      <h2>The Bug That Took Down the Internet</h2>

      <p>
        Morris attempted to prevent the worm from infecting the same machine
        multiple times. However, the mechanism designed to avoid reinfection did
        not work correctly.
      </p>

      <p>
        As a result, machines frequently became infected repeatedly. Multiple
        copies of the worm would run simultaneously, consuming system resources
        and causing many computers to slow down or crash.
      </p>

      <p>
        Within a short time, thousands of machines were affected, representing a
        significant portion of the internet at the time.
      </p>

      <h2>Aftermath</h2>

      <p>
        The Morris Worm led to the first major legal case involving computer
        hacking in the United States. Robert Morris was later prosecuted under
        the Computer Fraud and Abuse Act.
      </p>

      <p>
        The incident also prompted the creation of the first Computer Emergency
        Response Team (CERT), which was designed to coordinate responses to
        large-scale cybersecurity incidents.
      </p>

      <h2>Why It Still Matters</h2>

      <p>
        The Morris Worm demonstrated that software vulnerabilities could be
        exploited to automatically spread malware across networks. The same
        fundamental concept still underlies many modern cyber attacks.
      </p>

      <p>
        By recreating a simplified version of this environment, our project
        allows us to observe how worms propagate and better understand the
        security lessons that emerged from one of the earliest internet
        incidents.
      </p>
    </div>
  );
}
