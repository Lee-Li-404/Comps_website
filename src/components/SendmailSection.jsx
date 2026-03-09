export default function SendmailSection() {
  return (
    <div className="section">
      <h1>Sendmail Exploit</h1>

      <p>
        One of the main propagation techniques used by the Morris Worm involved
        exploiting a debugging feature in the <b>sendmail</b> mail transfer
        service. Sendmail was widely deployed on UNIX systems and handled
        incoming SMTP mail traffic.
      </p>

      <p>
        The service included a debugging mode that allowed administrators to
        execute commands while troubleshooting mail delivery. On many systems,
        this mode was accidentally exposed to remote users.
      </p>

      <h2>Opening the SMTP Connection</h2>

      <p>
        The attacker first connects to the target machine's SMTP service,
        typically running on port 25.
      </p>

      <code>{`telnet node-1 25`}</code>

      <p>Once connected, the attacker enables sendmail’s debug mode.</p>

      <code>{`DEBUG`}</code>

      <h2>Injecting a Shell Pipeline</h2>

      <p>
        Instead of specifying a normal mail recipient, the exploit uses the
        recipient field to inject a pipeline that forwards input directly to the
        system shell.
      </p>

      <code>{`rcpt to:<"| sed '1,/^$/d' | /bin/sh">`}</code>

      <p>
        This effectively converts the SMTP session into a remote command
        execution channel.
      </p>

      <h2>Uploading the Worm</h2>

      <p>
        After opening the shell pipeline, the attacker sends a block of data
        through the SMTP <b>DATA</b> section. This block contains the worm's
        source code.
      </p>

      <code>
        {`cat > worm_final.c << 'EOF'
... worm source code ...
EOF`}
      </code>

      <p>
        Once the source file has been written to disk, the remote machine
        compiles and launches the worm.
      </p>

      <code>
        {`/bin/cc -o worm_final worm_final.c
./worm_final`}
      </code>

      <h2>Automating the Attack</h2>

      <p>
        In our simulation environment, we automate this entire process using a
        Python script. The script attaches to the attacker machine inside the
        Docker network and performs the SMTP handshake automatically.
      </p>

      <code>
        {`child = pexpect.spawn('docker attach attacker')
child.expect('login:')
child.sendline('root')`}
      </code>

      <p>
        The script then sends the exploit commands and payload through the SMTP
        connection, allowing the worm to infect the target machine.
      </p>

      <code>
        {`child.sendline('telnet node-1 25')
child.sendline('DEBUG')
child.sendline('mail from:<attacker>')`}
      </code>

      <h2>Propagation</h2>

      <p>
        Once executed, the worm reads the list of hosts on the system and
        attempts to infect additional machines on the network using the same
        technique. Each newly infected machine launches its own worm instance,
        allowing the infection to spread autonomously.
      </p>
    </div>
  );
}
