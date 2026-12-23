FileHandler = {}
FileHandler.init = function(self, file)
    self.files = {file.path: file}
    while file.parent
        self.files[file.parent.path] = file.parent
        file = file.parent
    end while
    return self.enumerateFileSystem
end function
FileHandler.refresh = function(self)
    return self.enumerateFileSystem.removeDeletedFile
end function
FileHandler.removeDeletedFile
    for filePath in indexes(self.files)
        if self.file[filePath].name == null then remove(self.file, filePath)
    end for
    return self
end function
FileHandler.enumerateFileSystem = function(self)
    lst = values(self.files)
    i = 0
    while i < len(lst)
        if lst[i].is_folder and lst[i].has_permission("r") then lst = lst + lst[i].get_folders + lst[i].get_files
        self.files[lst[i].path] = lst[i]
        i = i + 1
    end while
    return self
end function
FileHandler.canAccessEntireFileSystem = function(self)
    for file in value(self.files)
        if (not file.has_permission("r")) or (not file.has_permission("w")) then return false
    end for
    return true
end function
FileHandler.isRoot = function(self)
    return self.canAccessEntireFileSystem
end function
FileHandler.isGuest = function(self)
    return not self.isRoot
end function

ComputerHandler = new FileHandler
ComputerHandler.init = function(self, computer)
    super.init(computer.File("/"))
    self.hardcodedFilePath = {"/": 1, "/etc": 1, "/etc/apt": 1, "/etc/apt/sources.txt": 1, "/etc/apt/aptcache.bin": 1, "/etc/passwd": 1, "/etc/init.d": 1, "/etc/xorg.conf": 1, "/etc/fstab": 1, "/lib": 1, "/lib/libssh.so": 1, "/lib/libftp.so": 1, "/lib/libhttp.so": 1, "/lib/libsql.so": 1, "/lib/libsmtp.so": 1, "/lib/libcam.so": 1, "/lib/librshell.so": 1, "/lib/librepository.so": 1, "/lib/blockchain.so": 1, "/lib/libadb.so": 1, "/lib/libsmartappliance.so": 1, "/lib/kernel_router.so": 1, "/lib/aptclient.so": 1, "/lib/metaxploit.so": 1, "/lib/crypto.so": 1, "/lib/kernel_module.so": 1, "/lib/init.so": 1, "/lib/net.so": 1, "/lib/libtrafficnet.so": 1, "/sys": 1, "/sys/xorg.sys": 1, "/sys/config.sys": 1, "/sys/network.cfg": 1, "/root": 1, "/root/Desktop": 1, "/root/Downloads": 1, "/root/Config": 1, "/root/Config/Browser.txt": 1, "/root/Config/Bank.txt": 1, "/root/Config/Mail.txt": 1, "/root/Config/Map.conf": 1, "/root/.Trash": 1, "/root/libssh.so": 1, "/root/libftp.so": 1, "/root/libhttp.so": 1, "/root/libsql.so": 1, "/root/libsmtp.so": 1, "/root/libcam.so": 1, "/root/librshell.so": 1, "/root/librepository.so": 1, "/root/blockchain.so": 1, "/root/libadb.so": 1, "/root/libsmartappliance.so": 1, "/root/kernel_router.so": 1, "/root/aptclient.so": 1, "/root/metaxploit.so": 1, "/root/crypto.so": 1, "/root/kernel_module.so": 1, "/root/init.so": 1, "/root/net.so": 1, "/root/libtrafficnet.so": 1, "/root/myprogram": 1, "/root/repository-server": 1, "/root/ssh-server": 1, "/root/ftp-server": 1, "/root/http-server": 1, "/root/rshell-server": 1, "/root/0": 1, "/root/1": 1, "/root/2": 1, "/root/3": 1, "/root/4": 1, "/root/5": 1, "/root/6": 1, "/root/7": 1, "/root/8": 1, "/root/9": 1, "/root/a": 1, "/root/b": 1, "/root/c": 1, "/root/d": 1, "/root/e": 1, "/root/f": 1, "/root/g": 1, "/root/h": 1, "/root/i": 1, "/root/j": 1, "/root/k": 1, "/root/l": 1, "/root/m": 1, "/root/n": 1, "/root/o": 1, "/root/p": 1, "/root/q": 1, "/root/r": 1, "/root/s": 1, "/root/t": 1, "/root/u": 1, "/root/v": 1, "/root/w": 1, "/root/x": 1, "/root/y": 1, "/root/z": 1, "/root/A": 1, "/root/B": 1, "/root/C": 1, "/root/D": 1, "/root/E": 1, "/root/F": 1, "/root/G": 1, "/root/H": 1, "/root/I": 1, "/root/J": 1, "/root/K": 1, "/root/L": 1, "/root/M": 1, "/root/N": 1, "/root/O": 1, "/root/P": 1, "/root/Q": 1, "/root/R": 1, "/root/S": 1, "/root/T": 1, "/root/U": 1, "/root/V": 1, "/root/W": 1, "/root/X": 1, "/root/Y": 1, "/root/Z": 1, "/root/FileExplorer.exe": 1, "/root/Terminal.exe": 1, "/root/Browser.exe": 1, "/root/Notepad.exe": 1, "/root/Settings.exe": 1, "/root/LogViewer.exe": 1, "/root/CodeEditor.exe": 1, "/root/ImageViewer.exe": 1, "/root/PDFReader.exe": 1, "/root/Map.exe": 1, "/root/Manual.exe": 1, "/root/ScanLan.exe": 1, "/root/Chat.exe": 1, "/root/Stocks.exe": 1, "/root/News.exe": 1, "/root/ExploitReport.exe": 1, "/root/HiringManager.exe": 1, "/root/ConfigCompany.exe": 1, "/root/ConfigLan.exe": 1, "/root/Mail.exe": 1, "/root/AdminMonitor.exe": 1, "/home": 1, "/home/guest": 1, "/home/guest/Desktop": 1, "/home/guest/Downloads": 1, "/home/guest/Config": 1, "/home/guest/Config/Browser.txt": 1, "/home/guest/Config/Bank.txt": 1, "/home/guest/Config/Mail.txt": 1, "/home/guest/Config/Map.conf": 1, "/home/guest/.Trash": 1, "/home/guest/libssh.so": 1, "/home/guest/libftp.so": 1, "/home/guest/libhttp.so": 1, "/home/guest/libsql.so": 1, "/home/guest/libsmtp.so": 1, "/home/guest/libcam.so": 1, "/home/guest/librshell.so": 1, "/home/guest/librepository.so": 1, "/home/guest/blockchain.so": 1, "/home/guest/libadb.so": 1, "/home/guest/libsmartappliance.so": 1, "/home/guest/kernel_router.so": 1, "/home/guest/aptclient.so": 1, "/home/guest/metaxploit.so": 1, "/home/guest/crypto.so": 1, "/home/guest/kernel_module.so": 1, "/home/guest/init.so": 1, "/home/guest/net.so": 1, "/home/guest/libtrafficnet.so": 1, "/home/guest/myprogram": 1, "/home/guest/repository-server": 1, "/home/guest/ssh-server": 1, "/home/guest/ftp-server": 1, "/home/guest/http-server": 1, "/home/guest/rshell-server": 1, "/home/guest/0": 1, "/home/guest/1": 1, "/home/guest/2": 1, "/home/guest/3": 1, "/home/guest/4": 1, "/home/guest/5": 1, "/home/guest/6": 1, "/home/guest/7": 1, "/home/guest/8": 1, "/home/guest/9": 1, "/home/guest/a": 1, "/home/guest/b": 1, "/home/guest/c": 1, "/home/guest/d": 1, "/home/guest/e": 1, "/home/guest/f": 1, "/home/guest/g": 1, "/home/guest/h": 1, "/home/guest/i": 1, "/home/guest/j": 1, "/home/guest/k": 1, "/home/guest/l": 1, "/home/guest/m": 1, "/home/guest/n": 1, "/home/guest/o": 1, "/home/guest/p": 1, "/home/guest/q": 1, "/home/guest/r": 1, "/home/guest/s": 1, "/home/guest/t": 1, "/home/guest/u": 1, "/home/guest/v": 1, "/home/guest/w": 1, "/home/guest/x": 1, "/home/guest/y": 1, "/home/guest/z": 1, "/home/guest/A": 1, "/home/guest/B": 1, "/home/guest/C": 1, "/home/guest/D": 1, "/home/guest/E": 1, "/home/guest/F": 1, "/home/guest/G": 1, "/home/guest/H": 1, "/home/guest/I": 1, "/home/guest/J": 1, "/home/guest/K": 1, "/home/guest/L": 1, "/home/guest/M": 1, "/home/guest/N": 1, "/home/guest/O": 1, "/home/guest/P": 1, "/home/guest/Q": 1, "/home/guest/R": 1, "/home/guest/S": 1, "/home/guest/T": 1, "/home/guest/U": 1, "/home/guest/V": 1, "/home/guest/W": 1, "/home/guest/X": 1, "/home/guest/Y": 1, "/home/guest/Z": 1, "/home/guest/FileExplorer.exe": 1, "/home/guest/Terminal.exe": 1, "/home/guest/Browser.exe": 1, "/home/guest/Notepad.exe": 1, "/home/guest/Settings.exe": 1, "/home/guest/LogViewer.exe": 1, "/home/guest/CodeEditor.exe": 1, "/home/guest/ImageViewer.exe": 1, "/home/guest/PDFReader.exe": 1, "/home/guest/Map.exe": 1, "/home/guest/Manual.exe": 1, "/home/guest/ScanLan.exe": 1, "/home/guest/Chat.exe": 1, "/home/guest/Stocks.exe": 1, "/home/guest/News.exe": 1, "/home/guest/ExploitReport.exe": 1, "/home/guest/HiringManager.exe": 1, "/home/guest/ConfigCompany.exe": 1, "/home/guest/ConfigLan.exe": 1, "/home/guest/Mail.exe": 1, "/home/guest/AdminMonitor.exe": 1, "/var": 1, "/var/system.log": 1, "/bin": 1, "/bin/cd": 1, "/bin/ls": 1, "/bin/ps": 1, "/bin/pwd": 1, "/bin/ifconfig": 1, "/bin/iwconfig": 1, "/bin/iwlist": 1, "/bin/cat": 1, "/bin/rm": 1, "/bin/mv": 1, "/bin/cp": 1, "/bin/ssh": 1, "/bin/ftp": 1, "/bin/mkdir": 1, "/bin/rmdir": 1, "/bin/chmod": 1, "/bin/reboot": 1, "/bin/whois": 1, "/bin/sudo": 1, "/bin/useradd": 1, "/bin/userdel": 1, "/bin/passwd": 1, "/bin/nslookup": 1, "/bin/build": 1, "/bin/touch": 1, "/bin/chown": 1, "/bin/chgrp": 1, "/bin/groupadd": 1, "/bin/groupdel": 1, "/bin/groups": 1, "/bin/kill": 1, "/bin/ping": 1, "/bin/apt-get": 1, "/bin/man": 1, "/bin/whoami": 1, "/bin/ln": 1, "/bin/scp": 1, "/bin/airmon": 1, "/bin/aireplay": 1, "/bin/aircrack": 1, "/bin/nmap": 1, "/bin/wallet": 1, "/bin/bash": 1, "/bin/0": 1, "/bin/1": 1, "/bin/2": 1, "/bin/3": 1, "/bin/4": 1, "/bin/5": 1, "/bin/6": 1, "/bin/7": 1, "/bin/8": 1, "/bin/9": 1, "/bin/a": 1, "/bin/b": 1, "/bin/c": 1, "/bin/d": 1, "/bin/e": 1, "/bin/f": 1, "/bin/g": 1, "/bin/h": 1, "/bin/i": 1, "/bin/j": 1, "/bin/k": 1, "/bin/l": 1, "/bin/m": 1, "/bin/n": 1, "/bin/o": 1, "/bin/p": 1, "/bin/q": 1, "/bin/r": 1, "/bin/s": 1, "/bin/t": 1, "/bin/u": 1, "/bin/v": 1, "/bin/w": 1, "/bin/x": 1, "/bin/y": 1, "/bin/z": 1, "/bin/A": 1, "/bin/B": 1, "/bin/C": 1, "/bin/D": 1, "/bin/E": 1, "/bin/F": 1, "/bin/G": 1, "/bin/H": 1, "/bin/I": 1, "/bin/J": 1, "/bin/K": 1, "/bin/L": 1, "/bin/M": 1, "/bin/N": 1, "/bin/O": 1, "/bin/P": 1, "/bin/Q": 1, "/bin/R": 1, "/bin/S": 1, "/bin/T": 1, "/bin/U": 1, "/bin/V": 1, "/bin/W": 1, "/bin/X": 1, "/bin/Y": 1, "/bin/Z": 1, "/usr": 1, "/usr/bin": 1, "/usr/bin/FileExplorer.exe": 1, "/usr/bin/Terminal.exe": 1, "/usr/bin/Browser.exe": 1, "/usr/bin/Notepad.exe": 1, "/usr/bin/Settings.exe": 1, "/usr/bin/LogViewer.exe": 1, "/usr/bin/CodeEditor.exe": 1, "/usr/bin/ImageViewer.exe": 1, "/usr/bin/PDFReader.exe": 1, "/usr/bin/Map.exe": 1, "/usr/bin/Manual.exe": 1, "/usr/bin/ScanLan.exe": 1, "/usr/bin/Chat.exe": 1, "/usr/bin/Stocks.exe": 1, "/usr/bin/News.exe": 1, "/usr/bin/ExploitReport.exe": 1, "/usr/bin/HiringManager.exe": 1, "/usr/bin/ConfigCompany.exe": 1, "/usr/bin/ConfigLan.exe": 1, "/usr/bin/Mail.exe": 1, "/usr/bin/AdminMonitor.exe": 1, "/boot": 1, "/boot/System.map": 1, "/boot/initrd.img": 1, "/boot/kernel.img": 1, "/server": 1, "/server/conf": 1, "/server/conf/sshd.conf": 1, "/server/conf/httpd.conf": 1, "/server/conf/ftpd.conf": 1, "/server/conf/repod.conf": 1, "/server/conf/rshelld.conf": 1, "/server/aptfiles": 1, "/server/aptfiles/helloworld": 1, "/server/aptfiles/heythere": 1, "/server/sshd": 1, "/server/encode.src": 1, "/server/decode.bin": 1, "/server/httpd": 1, "/server/ftpd": 1, "/server/repod": 1, "/server/rshelld": 1, "/server/smtpd": 1, "/server/criminald": 1, "/server/employeed": 1, "/server/bankd": 1, "/Public": 1, "/Public/htdocs": 1, "/Public/htdocs/downloads": 1, "/Public/htdocs/website.html": 1, "/Public/Downloads"}
    self.computer = computer
    return self
end function
ComputerHandler.enumerateFileSystem = function(self)
    super.enumerateFileSystem
    for filePath in indexes(self.hardcodedFilePath)
        if hasIndex(self.files, filePath) then continue
        file = self.computer.File(filePath)
        if typeof(file) == "file" then self.files[filePath] = file
    end for
    for filePath in indexes(self.hardcodedFilePath)
        if not hasIndex(self.hardcodedFilePath, filePath) then self.hardcodedFilePath[filePath] = 1
    end for
    return self
end function
ComputerHandler.isRoot = function(self)
    return self.computer.delete_user(" ", 1) != "Denied. Only root user can execute this command."
end function
ComputerHandler.isGuest = function(self)
    return self.computer.connect_wifi(" ", " ", " ", " ") == "connect_wifi: permission denied. Guest users can not execute this method"
end function

FtpShellHandler = new ComputerHandler
FtpShellHandler.init = function(self, ftpshell)
    super.init(ftpshell.host_computer)
    self.ftpshell = ftpshell
    return self
end function

ShellHandler = new ComputerHandler
ShellHandler.init = function(self, shell)
    super.init(shell.host_computer)
    self.shell = shell
    return self
end function

