export default function FingerdSection() {
  return (
    <div className="section">
      <h1>Fingerd Buffer Overflow</h1>

      <p>
        Another major vulnerability exploited by the Morris Worm involved the
        <b> fingerd </b> service. Fingerd was a small network program that
        allowed users to query information about accounts on a remote machine.
      </p>

      <p>A typical request might look like this:</p>

      <code>{`echo username | nc target_machine 79`}</code>

      <p>
        The server would respond with information such as login name, home
        directory, and last login time.
      </p>

      <h2>The Vulnerability</h2>

      <p>
        The original fingerd implementation contained a critical security flaw.
        It read incoming input using the unsafe C function <b>gets()</b>.
      </p>

      <code>
        {`char line[512];
gets(line);`}
      </code>

      <p>
        The <b>gets()</b> function does not check the length of input data. If
        an attacker sends more data than the buffer can hold, the excess bytes
        overwrite memory on the stack.
      </p>

      <p>
        By carefully crafting this input, an attacker can overwrite the
        program's return address and redirect execution to malicious code. This
        technique is known as a <b>buffer overflow</b>.
      </p>

      <h2>How the Worm Uses This</h2>

      <p>
        In our simulation, the worm exploits the fingerd vulnerability to gain a
        remote shell on the target machine. Once access is obtained, the worm
        transfers its source code and compiles it on the newly compromised
        system.
      </p>

      <h3>Attack Sequence</h3>

      <code>
        {`node-10 connecting to 172.20.0.12:79
sending crafted overflow payload
overwriting return address
spawning remote shell
transferring worm files
compiling worm
./worm_bsd
node-12 compromised`}
      </code>

      <p>
        After the worm starts running on the new machine, it scans the network
        for additional targets and repeats the process.
      </p>

      <h2>Preparing the Worm Files</h2>

      <p>
        In our sandbox environment, the attacker prepares the worm by unpacking
        the source files and compiling them inside the simulated 4.3BSD system.
      </p>

      <code>
        {`cd /tmp
mt -f /dev/rmt12 rew
tar xvf /dev/rmt12
cc worm_bsd.c -o worm_bsd
cc send_file_over_socket_bsd.c -o send_file_over_socket_bsd`}
      </code>

      <p>Once compiled, the worm is launched:</p>

      <code>{`./worm_bsd`}</code>

      <p>
        The newly infected system then begins attacking neighboring machines
        using the same vulnerability, allowing the infection to propagate across
        the network.
      </p>
    </div>
  );
}
