import React from "react";

export default function Simulation() {
  return (
    <div className="section">
      <h1>Simulation Environment</h1>

      <p>
        Project Repository:{" "}
        <a
          href="https://github.com/Lee-Li-404/Winter2026Comps"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#00ff9c", textDecoration: "underline" }}
        >
          github-link
        </a>
      </p>

      <p>
        To study the behavior of the Morris Worm safely, we built a sandboxed
        network environment that recreates important aspects of the early
        internet. Instead of attempting to reproduce the worm exactly, our goal
        was to build a system similar enough to observe how self-propagating
        malware spreads across vulnerable machines.
      </p>

      <h2>Architecture</h2>

      <p>
        Our environment combines modern container technology with historical
        operating system emulation.
      </p>

      <ul>
        <li>Docker containers simulate multiple networked machines</li>
        <li>Each container runs the SIMH hardware emulator</li>
        <li>SIMH boots the historical 4.3BSD UNIX operating system</li>
        <li>
          Classic network services such as sendmail and fingerd run inside the
          simulated machines
        </li>
      </ul>

      <p>
        These machines communicate with each other through a virtual Docker
        network, allowing the worm to spread between nodes just as it would on a
        real network.
      </p>

      <h2>Launching the Simulation</h2>

      <p>
        The entire environment can be launched automatically using our setup
        scripts.
      </p>

      <code>
        {`cd main/docker
./build.sh`}
      </code>

      <p>
        This builds the Docker images and initializes the 4.3BSD systems inside
        the containers.
      </p>

      <code>{`docker compose up`}</code>

      <p>
        Once the network is running, an attacker node launches the worm which
        begins attempting to infect neighboring machines.
      </p>

      <h2>Infection Process</h2>

      <p>
        When the worm runs on a machine, it scans the network for additional
        targets and attempts to propagate using vulnerable services.
      </p>

      <ol>
        <li>The worm reads the system host list</li>
        <li>It selects neighboring machines as targets</li>
        <li>It attempts to exploit sendmail or fingerd</li>
        <li>If successful, the worm transfers its source code</li>
        <li>The code is compiled locally on the new machine</li>
        <li>The newly infected machine begins spreading the worm</li>
      </ol>

      <h2>Automation</h2>

      <p>
        To automate the attack process, we implemented a Python script that
        interacts with the attacker node inside the Docker environment.
      </p>

      <p>
        The script uses <b>pexpect</b> to control the simulated BSD terminal,
        perform login, and launch the exploit sequence automatically.
      </p>

      <code>
        {`child = pexpect.spawn('docker attach attacker')
child.expect('login:')
child.sendline('root')`}
      </code>

      <p>
        Once logged in, the script launches the exploit and delivers the worm
        payload to the target machine.
      </p>

      <h2>Real-Time Network Tracking</h2>

      <p>
        To observe the worm's behavior, we implemented a monitoring node that
        tracks network activity during the attack.
      </p>

      <p>
        The tracker listens for exploit attempts using tcpdump and records
        traffic targeting services commonly used during infection.
      </p>

      <code>{`tcpdump -i tcp and (dst port 25 or dst port 79)`}</code>

      <p>
        As connections occur between machines, the tracker records the
        interaction and updates the visualization. This allows us to watch the
        worm propagate across the simulated network in real time.
      </p>

      <p>
        The visualization shows which machines are communicating, making it
        possible to observe the spread of the infection across the network.
      </p>
    </div>
  );
}
