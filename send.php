<?php
if($_SERVER['REQUEST_METHOD']==='POST'){
  $to = 'administrativo@mastersaude.med.br';
  $subject = 'Contato Sobre a Venda da Clínica Odontológica de BH';
  $nome = htmlspecialchars($_POST['nome']);
  $telefone = htmlspecialchars($_POST['telefone']);
  $mensagem = htmlspecialchars($_POST['mensagem']);

  $body = "<strong>Nome:</strong> $nome<br><strong>Telefone:</strong> $telefone<br><strong>Mensagem:</strong><br>$mensagem";
  $headers = "MIME-Version: 1.0"."\r\n";
  $headers .= "Content-type:text/html;charset=UTF-8"."\r\n";
  $headers .= 'From: administrativo@mastersaude.med.br' . "\r\n";

  if(mail($to,$subject,$body,$headers)){
    echo '<script>alert("Mensagem enviada com sucesso!");window.history.back();</script>';
  } else {
    echo '<script>alert("Erro ao enviar. Tente novamente.");window.history.back();</script>';
  }
}