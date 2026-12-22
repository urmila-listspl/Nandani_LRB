package auditClasses;
public class test1 extends Thread
{
   String t="";
   int i=0;
   public test1()
   {


   }
   public void run()
   {

      while (i<=10)
      {

		  System.out.println("Hello"+i);
		  try
		  {

			  Thread.sleep(1000);
	      }
	      catch(Exception e)
	      {
		       System.out.println("error=" +e);
	      }

	      i++;
      }

   }

  /* public static void main(String s[])
   {


	  test t1=new test();
	  t1.start();

   }*/

}

